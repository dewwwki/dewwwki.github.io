# Personal Portfolio — GitHub Pages

A static, responsive portfolio built with plain HTML, CSS and JavaScript. It needs no build step, framework, paid service or server. It is designed to be uploaded directly into a repository named `YOUR-USERNAME.github.io`.

## Files

- `index.html` — homepage with the two interactive glass panels.
- `creative.html` — social channels, creative-content gallery and optional music player.
- `engineering.html` — project archive with category filters.
- `project.html` — reusable detailed case-study page. Each engineering card opens this page with its own project ID.
- `styles.css` — shared visual system, responsive layout, glass effects and animations.
- `site-config.js` — **the main file to personalise and update**.
- `app.js` — page behaviour and content rendering.
- `assets/images/` — add your own project images and thumbnails here.
- `assets/audio/` — optional music file goes here.

## 1. Personalise the website

Open `site-config.js`. Replace the values in `identity` and add your links in `social`:

```js
identity: {
  name: "Your full name",
  username: "@yourhandle",
  shortName: "Your name",
  tagline: "Your personal tagline",
  introduction: "A short introduction about you.",
  email: "you@example.com",
  location: "Your city (optional)",
  yearStarted: 2026
},

social: {
  youtube: "https://www.youtube.com/@yourchannel",
  twitch: "https://www.twitch.tv/yourchannel",
  tiktok: "https://www.tiktok.com/@yourchannel",
  github: "https://github.com/yourusername"
}
```

You can leave any social URL as an empty string (`""`) until you are ready. Empty links are hidden rather than shown as broken buttons. The email and location are currently stored for future use; they are not published as contact details by default.

## 2. Add creative content

In `site-config.js`, find `creative.items` and add objects. Example:

```js
items: [
  {
    title: "A project video",
    description: "A short explanation of what this video is about.",
    type: "YouTube video",
    youtubeId: "YOUR_YOUTUBE_VIDEO_ID",
    thumbnail: "assets/images/video-thumbnail.jpg",
    url: ""
  },
  {
    title: "A behind-the-scenes post",
    description: "A few words about this creative project.",
    type: "Behind the scenes",
    youtubeId: "",
    thumbnail: "assets/images/behind-the-scenes.jpg",
    url: "https://example.com/your-post"
  }
]
```

Notes:
- `youtubeId` is the part after `v=` in a YouTube video URL. For example, in `https://www.youtube.com/watch?v=abcdefghijk`, the ID is `abcdefghijk`.
- `thumbnail` is optional. Put images in `assets/images/` and use a relative path.
- `url` is optional and can point to an external post or project.
- The preview opens in a dialog. A YouTube video is embedded using YouTube's privacy-enhanced domain.

## 3. Add engineering projects

Add objects to `engineering.projects`. Example:

```js
projects: [
  {
    id: "ray-inspired-robot",
    title: "Ray-inspired underwater robot",
    category: "robotics",
    year: "2026",
    status: "Concept",
    excerpt: "Exploring a compact underwater robot inspired by the movement of a ray.",
    overview: "Describe the project and its current state.",
    goal: "Explain the problem or objective.",
    process: "Describe research, sketches, CAD, calculations, materials and design decisions.",
    challenges: "Explain the hardest problems and how you approached them.",
    results: "Describe what works, what you learned and what you would change next.",
    cover: "assets/images/ray-robot-cover.jpg",
    gallery: [
      "assets/images/ray-robot-sketch.jpg",
      "assets/images/ray-robot-cad.jpg"
    ],
    videoId: "",
    tags: ["CAD", "Mechanisms", "Prototyping"]
  }
]
```

Supported categories for the filters are `mechanical`, `robotics` and `experiments`. Any other category still appears under **All projects**. The project `id` must be unique and should use simple lowercase letters, numbers and hyphens. The detail page uses `overview`, `goal`, `process`, `challenges` and `results` to create the case study. `cover`, `gallery`, `videoId` and `tags` are optional.

## 4. Add optional background music

1. Add an MP3 or OGG file you have permission to publish to `assets/audio/`.
2. In `site-config.js`, set the music source, for example:

```js
music: {
  src: "assets/audio/my-track.mp3",
  title: "Track title",
  artist: "Artist name"
}
```

The player will appear on the Creative page once a valid source is configured. Music does **not** autoplay. Visitors choose when to play it. Do not publish copyrighted music unless you have the necessary permission.

## 5. Publish with GitHub Pages

If your repository is already named `YOUR-USERNAME.github.io` and GitHub Pages is already enabled:

1. Upload all files and folders from this project into the **root** of that repository. Do not upload the outer `personal-portfolio` folder itself as a nested folder.
2. Keep `index.html` directly in the repository root.
3. Commit the changes to the branch selected in **Settings → Pages** (often `main`).
4. Wait for the Pages deployment to complete, then refresh `https://YOUR-USERNAME.github.io`.

If you use Codespaces, extract/copy these files into the repository workspace, then commit and push them:

```bash
git add .
git commit -m "Build personal portfolio"
git push
```

## 6. Updating the website later

Most regular updates only require editing `site-config.js` and adding media to `assets/images/` or `assets/audio/`. You do not need to edit `app.js` to add a normal content card or project. For layout or visual changes, edit `styles.css` and the relevant HTML page.

## Technical notes

- No framework, package manager or build command is required.
- All pages are ordinary static files and work with GitHub Pages.
- The site includes keyboard focus styles, reduced-motion handling, responsive layouts and no autoplaying audio.
- External channel links open in a new tab with `noopener noreferrer`.
- Large videos should be embedded rather than committed to the repository. Keep image files reasonably compressed.
