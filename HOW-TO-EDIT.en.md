# Edit the portfolio — step-by-step guide

Most personal changes are made in **`site-config.js`**. Interface wording is in `translations/`, and visual changes are in `styles.css`.

## 1. Change your name and username

Open `site-config.js` and edit the `identity` section:

```js
identity: {
  name: "Your first and last name",
  shortName: "Your short name",
  username: "@yourhandle",
  // ...
}
```

- `name` appears in the homepage introduction and profile card.
- `shortName` appears in the logo and footer.
- `username` is your public handle. Leave it empty if you do not want it shown.

Keep the quotation marks and commas. Do not remove the surrounding braces.

## 2. Replace the profile picture

1. Prepare a square WebP, JPG or PNG image.
2. Copy it into `assets/images/`.
3. Set its exact path in `site-config.js`:

   ```js
   profileImage: "assets/images/my-photo.webp",
   ```

4. Save and reload the site. If the image path is wrong, the placeholder illustration is used instead.

An optimised square image around 300–600 pixels wide is enough for the current profile display.

## 3. Edit the tagline and introduction

In `site-config.js`, change both language values:

```js
tagline: {
  fr: "Ma phrase en français.",
  en: "My English tagline."
},
introduction: {
  fr: "Une courte présentation en français.",
  en: "A short introduction in English."
},
```

The language selector displays the matching value. Do not put HTML tags in these text fields.

## 4. Change the YouTube channel and Posts links

The supplied channel is already configured in `site-config.js`:

```js
creative: {
  youtube: {
    channelId: "UC6NBEtcHueUF8bz3uI_DqhA",
    channelUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA",
    postsUrl: "https://www.youtube.com/channel/UC6NBEtcHueUF8bz3uI_DqhA/posts?pvf=CAI%253D",
    channelName: "",
    featuredVideoId: ""
  },
  // ...
}
```

- `channelId` is the public channel ID used by the optional API updater. Do not replace it unless the channel changes.
- `channelUrl` opens the channel itself.
- `postsUrl` opens the Posts tab.
- `channelName` is optional. Leave it blank and the API updater can fill the displayed channel title after it runs successfully.

If you ever replace the channel, update all three channel fields together.

## 5. Set a manual featured video

If you do not use the automatic updater, paste the 11-character video ID into:

```js
featuredVideoId: "YOUR_VIDEO_ID"
```

For a link such as `https://www.youtube.com/watch?v=abcdefghijk`, the ID is `abcdefghijk`. Do not paste the whole URL into this field. The manual ID is a fallback: an automatically retrieved video takes priority when the JSON data contains one.

## 6. Enable automatic featured-video selection

The website includes:

- `scripts/update-featured-video.mjs` — calls the official YouTube Data API;
- `.github/workflows/update-featured-video.yml` — runs weekly and on demand;
- `data/featured-video.json` — the public metadata file read by the page.

To activate it:

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project and enable **YouTube Data API v3**.
3. Create an API key and, where available, restrict it to YouTube Data API v3.
4. In your GitHub repository, open **Settings → Secrets and variables → Actions**.
5. Choose **New repository secret**.
6. Name it exactly `YOUTUBE_API_KEY` and paste your key as the value.
7. Open **Actions → Refresh featured YouTube video → Run workflow**.
8. Check that the run succeeds and that `data/featured-video.json` receives a new commit.

The updater scans the uploads playlist, reads public video statistics and selects the upload with the highest view count. Likes are used only to break a tie. The workflow runs weekly to avoid repeated API calls on every website visit.

**Security:** never paste the API key into `site-config.js`, `app.js`, `data/featured-video.json`, a workflow file, a screenshot or a public commit. If a key is accidentally committed, revoke it in Google Cloud and create a replacement.

If the secret is not present, the updater exits without changing the JSON file. The website remains usable with the manual video ID or with the empty featured-video placeholder.

## 7. Change the Spotify playlist

In `site-config.js`, replace the URL:

```js
spotify: {
  playlistUrl: "https://open.spotify.com/playlist/YOUR_PLAYLIST_ID"
}
```

Use a normal Spotify playlist URL. The page extracts the playlist ID and builds the official responsive embed. The player does not autoplay; visitors control playback. Keep its container at least 280 pixels wide so the Spotify audio layout is not clipped.

## 8. Edit interface translations

Open `translations/fr.js` or `translations/en.js`. Text is organised by page and component: `home`, `creative`, `engineering`, `project`, and `footer`.

Example:

```js
home: {
  hero: {
    greeting: "Hello, I'm"
  }
}
```

Only edit the text inside quotation marks. Keep property names, braces and commas intact. After editing, reload the site and switch between French and English.

## 9. Add media and future projects

- Profile image: `assets/images/`.
- Future project media: create a dedicated folder such as `assets/images/projects/robot-name/`.
- GIFs can be stored alongside project images.
- Large videos should normally be embedded from a suitable service rather than committed to the repository.

The Engineering project catalogue is a later stage. For now, `engineering.projects` is reserved in `site-config.js`, and `project.html` is only a placeholder template. Do not add a link to a project page until its data and page are implemented.

## 10. Change colours and effects

In `styles.css`, start with the `:root` variables:

- `--bg`: overall background;
- `--blue` / `--blue-strong`: blue accents;
- `--violet` / `--violet-strong`: violet accents;
- `--ink`: main text;
- `--muted`: secondary text;
- `--radius-*`: shared corner radii.

Change one or two values at a time, then inspect the site at desktop and mobile widths.

## 11. Common troubleshooting

**The page does not show my new text.** Check quotation marks, commas and braces, then perform a full reload.

**The profile picture is missing.** Check that the file is in `assets/images/` and that the path exactly matches `profileImage`.

**The YouTube channel link is hidden.** Confirm that `channelUrl` is a complete HTTPS URL on `youtube.com`.

**The featured-video box is empty.** Either set `featuredVideoId` manually or configure the `YOUTUBE_API_KEY` secret and run the GitHub Actions workflow. Check the Actions log if the run fails.

**The Spotify player is blank.** Confirm that `playlistUrl` is a public Spotify playlist link, that the playlist ID is correct, and that your browser allows Spotify embeds. The direct Spotify link remains available when the embed cannot load.

**The FR / EN choice is not remembered.** Check whether the browser blocks local storage. Language switching should still work during the current page view.

**Styles or scripts are missing.** Keep `styles.css`, `app.js` and `site-config.js` beside `index.html`; do not move the `assets/`, `data/` or `translations/` folders.

**The browser console shows an error.** Press `F12`, open the Console tab and check the reported file and line number first.
