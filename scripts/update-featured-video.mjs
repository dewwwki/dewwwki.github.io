import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(scriptDirectory, "..");
const configPath = resolve(projectDirectory, "site-config.js");
const outputPath = resolve(projectDirectory, "data", "featured-video.json");
const apiKey = String(process.env.YOUTUBE_API_KEY || "").trim();

if (!apiKey) {
  console.log("YOUTUBE_API_KEY is not configured. Keeping the current JSON and any manual featured-video fallback.");
  process.exit(0);
}

const configSource = await readFile(configPath, "utf8");
const sandbox = { window: {} };
runInNewContext(configSource, sandbox, { timeout: 1000, filename: "site-config.js" });
const youtubeConfig = sandbox.window.SITE_CONFIG?.creative?.youtube;
const channelId = String(youtubeConfig?.channelId || "").trim();

if (!/^UC[a-zA-Z0-9_-]{20,}$/.test(channelId)) {
  throw new Error("site-config.js must contain a valid YouTube channelId before the updater can run.");
}

const API_ROOT = "https://youtube.googleapis.com/youtube/v3";

async function youtubeRequest(resource, params) {
  const url = new URL(`${API_ROOT}/${resource}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  url.searchParams.set("key", apiKey);

  const response = await fetch(url, {headers: {accept: "application/json"}});
  const body = await response.text();
  let payload;
  try {
    payload = body ? JSON.parse(body) : {};
  } catch {
    throw new Error(`YouTube API returned unreadable JSON for ${resource} (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    const reason = payload?.error?.errors?.[0]?.reason || payload?.error?.status || "unknown_error";
    const message = payload?.error?.message || response.statusText;
    throw new Error(`YouTube API ${resource} failed (HTTP ${response.status}, ${reason}): ${message}`);
  }
  return payload;
}

const channelResponse = await youtubeRequest("channels", {
  part: "snippet,contentDetails",
  id: channelId
});
const channel = channelResponse.items?.[0];
if (!channel) throw new Error(`No public channel was returned for channel ID ${channelId}.`);

const uploadsPlaylistId = channel.contentDetails?.relatedPlaylists?.uploads;
if (!uploadsPlaylistId) throw new Error("YouTube did not return an uploads playlist for this channel.");

const videoIds = [];
let pageToken = "";
let playlistPages = 0;
const maximumPlaylistPages = 2000; // Protect against an unexpectedly large or looping response.

do {
  const page = await youtubeRequest("playlistItems", {
    part: "contentDetails",
    maxResults: 50,
    playlistId: uploadsPlaylistId,
    pageToken
  });
  for (const item of page.items || []) {
    const videoId = item.contentDetails?.videoId;
    if (videoId) videoIds.push(videoId);
  }
  pageToken = page.nextPageToken || "";
  playlistPages += 1;
  if (playlistPages >= maximumPlaylistPages && pageToken) {
    throw new Error("The uploads playlist exceeds the safety limit of 100,000 videos; no output file was changed.");
  }
} while (pageToken);

const uniqueVideoIds = [...new Set(videoIds)];
const videos = [];
for (let index = 0; index < uniqueVideoIds.length; index += 50) {
  const ids = uniqueVideoIds.slice(index, index + 50);
  if (!ids.length) continue;
  const response = await youtubeRequest("videos", {
    part: "snippet,statistics",
    id: ids.join(",")
  });
  videos.push(...(response.items || []));
}

const candidates = videos
  .filter((item) => item?.id && item?.snippet)
  .map((item) => ({
    videoId: item.id,
    title: item.snippet.title || "",
    description: String(item.snippet.description || "").slice(0, 1200),
    thumbnailUrl: item.snippet.thumbnails?.maxres?.url
      || item.snippet.thumbnails?.standard?.url
      || item.snippet.thumbnails?.high?.url
      || item.snippet.thumbnails?.medium?.url
      || item.snippet.thumbnails?.default?.url
      || "",
    publishedAt: item.snippet.publishedAt || "",
    viewCount: Number(item.statistics?.viewCount || 0),
    likeCount: Number(item.statistics?.likeCount || 0),
    watchUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(item.id)}`
  }))
  .sort((left, right) => {
    if (right.viewCount !== left.viewCount) return right.viewCount - left.viewCount;
    if (right.likeCount !== left.likeCount) return right.likeCount - left.likeCount;
    return String(right.publishedAt).localeCompare(String(left.publishedAt));
  });

const channelThumbnail = channel.snippet?.thumbnails?.high?.url
  || channel.snippet?.thumbnails?.medium?.url
  || channel.snippet?.thumbnails?.default?.url
  || "";
const output = {
  status: candidates.length ? "ready" : "no-public-videos",
  channelId,
  metric: "viewCount (likes break ties)",
  generatedAt: new Date().toISOString(),
  channel: {
    title: channel.snippet?.title || "",
    thumbnailUrl: channelThumbnail
  },
  video: candidates[0] || null,
  scannedVideoCount: uniqueVideoIds.length
};

await mkdir(dirname(outputPath), {recursive: true});
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");

if (output.video) {
  console.log(`Featured video: ${output.video.title} (${output.video.viewCount.toLocaleString("en-US")} views).`);
} else {
  console.log("The channel has no public videos available to the API yet.");
}
console.log(`Scanned ${uniqueVideoIds.length} uploads across ${playlistPages} playlist page(s).`);
