// update-youtube.mjs
// Asks the official YouTube Data API for your channel and your best video, then writes data/youtube.json.
// GitHub runs it for you (see .github/workflows/update-youtube.yml). You never need to run it yourself.
// (FR) Demande à YouTube ta chaîne et ta meilleure vidéo, puis écrit data/youtube.json.
//
// "Best" = the highest score:  views + likeWeight x likes
// Views count most; likes are a bonus. Change likeWeight in site-config.js.
//
// The secret key is read from the YOUTUBE_API_KEY secret. It is never written to any file.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const output = new URL("data/youtube.json", root);
const API = "https://www.googleapis.com/youtube/v3/";
const key = (process.env.YOUTUBE_API_KEY || "").trim();

const clean = (v) => (typeof v === "string" && !/^\s*(YOUR_|$)/i.test(v) ? v.trim() : "");

async function readConfig() {
  const code = await readFile(new URL("site-config.js", root), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "site-config.js" });
  return sandbox.window.SITE_CONFIG || {};
}

async function api(path, params) {
  const response = await fetch(API + path + "?" + new URLSearchParams({ ...params, key }));
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`YouTube answered ${response.status}: ${body.error?.message || "unknown error"}`);
  }
  return body;
}

const picture = (thumbnails, order) => order.map((size) => thumbnails?.[size]?.url).find(Boolean) || "";

async function main() {
  if (!key) {
    console.log("::notice::No YOUTUBE_API_KEY secret yet, nothing to do. The site keeps using site-config.js.");
    return;
  }

  const config = await readConfig();
  const youtube = config.youtube || {};
  const url = clean(youtube.channelUrl);
  const id = clean(youtube.channelId) || url.match(/\/channel\/(UC[\w-]+)/)?.[1];
  const handle = url.match(/youtube\.com\/(@[^/?#]+)/)?.[1];
  if (!id && !handle) throw new Error("Add your channel address in site-config.js (youtube.channelUrl).");

  const likeWeight = Number.isFinite(youtube.likeWeight) && youtube.likeWeight >= 0 ? youtube.likeWeight : 5;

  const channels = await api("channels", {
    part: "snippet,contentDetails,statistics",
    ...(id ? { id } : { forHandle: decodeURIComponent(handle) })
  });
  const channel = channels.items?.[0];
  if (!channel) throw new Error("YouTube found no channel for " + (id || handle));

  // every public upload (50 per request, at most 20 requests = 1000 videos)
  const uploads = channel.contentDetails.relatedPlaylists.uploads;
  const ids = [];
  let pageToken = "";
  for (let page = 0; page < 20; page++) {
    let list;
    try {
      list = await api("playlistItems", { part: "contentDetails", playlistId: uploads, maxResults: "50", ...(pageToken && { pageToken }) });
    } catch (error) {
      if (String(error.message).includes("404")) break; // a channel without any video has no uploads list
      throw error;
    }
    ids.push(...(list.items || []).map((item) => item.contentDetails.videoId));
    pageToken = list.nextPageToken;
    if (!pageToken) break;
  }

  let best = null;
  for (let start = 0; start < ids.length; start += 50) {
    const batch = await api("videos", { part: "snippet,statistics,status", id: ids.slice(start, start + 50).join(",") });
    for (const video of batch.items || []) {
      if (video.status?.privacyStatus !== "public") continue;
      if (video.snippet.liveBroadcastContent && video.snippet.liveBroadcastContent !== "none") continue;
      const views = Number(video.statistics?.viewCount || 0);
      const likes = video.statistics?.likeCount === undefined ? null : Number(video.statistics.likeCount);
      const score = views + likeWeight * (likes || 0);
      if (!best || score > best.score) best = { video, views, likes, score };
    }
  }

  const stats = channel.statistics || {};
  const data = {
    channel: {
      id: channel.id,
      title: channel.snippet.title,
      handle: channel.snippet.customUrl || handle || "",
      url: url || "https://www.youtube.com/channel/" + channel.id,
      thumbnail: picture(channel.snippet.thumbnails, ["medium", "high", "default"]),
      subscribers: stats.hiddenSubscriberCount ? null : Number(stats.subscriberCount || 0)
    },
    video: best && {
      id: best.video.id,
      title: best.video.snippet.title,
      publishedAt: best.video.snippet.publishedAt,
      thumbnail: picture(best.video.snippet.thumbnails, ["maxres", "standard", "high", "medium"]),
      views: best.views,
      likes: best.likes,
      url: "https://www.youtube.com/watch?v=" + best.video.id
    }
  };

  // only rewrite the file when something really changed (avoids a useless daily commit)
  const previous = await readFile(output, "utf8").then(JSON.parse).catch(() => null);
  const same = previous && JSON.stringify({ channel: previous.channel, video: previous.video }) === JSON.stringify(data);
  if (same) {
    console.log("No change.");
    return;
  }
  await mkdir(new URL("data/", root), { recursive: true });
  await writeFile(output, JSON.stringify({ updatedAt: new Date().toISOString(), ...data }, null, 2) + "\n");
  console.log(best ? `Featured video: ${best.video.snippet.title} (${best.views} views)` : "No public video yet.");
}

main().catch((error) => {
  console.error("::error::" + error.message);
  process.exitCode = 1;
});
