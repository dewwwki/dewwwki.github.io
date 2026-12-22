# How to edit the website

## Three rules before you start

1. Only change what is **between quotes** `"..."`. Keep the commas, the braces `{ }` and the brackets `[ ]`.
2. Do not type a straight quote `"` inside a text: use “these quotes” instead.
3. File names: no spaces and no accents, and capitals count (`Photo.JPG` and `photo.jpg` are two different files). On Windows, show file extensions: File Explorer, **View**, **Show**, **File name extensions**.

To edit a file: on your computer with **Notepad**, or directly on GitHub once the site is online (open the file, click the pencil ✏️, then **Commit changes**).

Made a mistake? **Ctrl+Z** undoes it. If an orange banner "Error in …" appears on the site, a comma or a quote is missing in the file it names.

---

## 1. Change the name and username

File: `site-config.js`, fields `name` and `username`.

```js
  name: "First Last",
  username: "Dewwwki",
```

`name` is shown in big letters. `username` is shown under it with an `@` (type it without the `@`). While `name` still says `YOUR_NAME`, the username takes its place.

## 2. Change the profile picture

1. Copy your picture into the folder `assets/images/`, for example `me.jpg`. A square picture of about 600 × 600 pixels, under 300 KB, works best.
2. In `site-config.js`, field `profileImage`:

```js
  profileImage: "assets/images/me.jpg",
```

## 3. Change the YouTube channel link

File: `site-config.js`, block `youtube`.

```js
    channelUrl: "https://www.youtube.com/@Dewwwki_x",
    channelName: "Dewwwki",
    channelLogo: "",
```

To show your channel logo, put the picture in `assets/images/`, then write `channelLogo: "assets/images/logo.jpg",`.

## 4. Change the Spotify playlist

In Spotify: **···** next to the playlist, **Share**, **Copy link to playlist**. The playlist must be **public** for visitors to see it.

File: `site-config.js`, block `spotify`.

```js
    playlistUrl: "https://open.spotify.com/playlist/59rX67Ukv3nOEzBtZJvLo7"
```

Music never starts by itself: the visitor presses play.

## 5. Change the featured video

### Simple way: choose the video yourself

In `site-config.js`, paste the video's address (`youtu.be`, `youtube.com/watch` and Shorts links work). The title is optional.

```js
    featuredVideo: "https://youtu.be/XXXXXXXXXXX",
    featuredVideoTitle: { fr: "Titre de ma vidéo", en: "Title of my video" },
```

Replace `XXXXXXXXXXX` with your video's ID (or paste the whole address).

### Automatic way: your best video, updated every day

Once a day, GitHub asks YouTube for your public videos and shows the one with the best score: **views + 5 × likes**. You can change the `5` in `site-config.js` (`likeWeight`). When it is running, it replaces the video you chose by hand.

It is free, and it needs a Google "API key" (a password used only for this job). Google's menu names may change a little.

1. Go to [console.cloud.google.com](https://console.cloud.google.com) with your Google account and create a project.
2. **APIs & Services**, **Library**, search for **YouTube Data API v3**, then **Enable**.
3. **APIs & Services**, **Credentials**, **Create credentials**, **API key**.
4. Open the key, **API restrictions**, **Restrict key**, tick **YouTube Data API v3**, then **Save**.
5. On GitHub, in your repository: **Settings**, **Secrets and variables**, **Actions**, **New repository secret**. Name: `YOUTUBE_API_KEY`. Secret: your key. Then **Add secret**.
6. **Actions** tab, **YouTube featured video**, **Run workflow**. After that it runs by itself every morning.

**Never write the key in a file of the website**: anyone could read it.

GitHub pauses the task after 60 days without activity in the repository. To restart it: **Actions** tab, **Enable workflow**.

To go back to the video chosen by hand: **Actions** tab, **YouTube featured video**, **···**, **Disable workflow**, then put this back in `data/youtube.json`:

```json
{"updatedAt": null, "channel": null, "video": null}
```

## 6. Add an engineering project

1. In `assets/projects/`, copy the folder `exemple-projet` and rename the copy, for example `robot-arm`.
2. Open `content/projects.js` and paste this block **just below the line** `window.PROJECTS = [`:

```js
  {
    id: "robot-arm",
    status: "in-progress",
    date: "2026-12",
    category: { fr: "Robotique", en: "Robotics" },
    title: { fr: "Bras robotisé", en: "Robot arm" },
    summary: {
      fr: "Une ou deux phrases qui résument le projet.",
      en: "One or two sentences that sum up the project."
    },
    cover: "couverture.svg",
    coverAlt: { fr: "Description de l'image", en: "Description of the picture" },
    sections: [
      {
        title: { fr: "Objectif", en: "Goal" },
        text: { fr: ["Première phrase.", "Deuxième phrase."], en: ["First sentence.", "Second sentence."] }
      }
    ],
    gallery: [
      { file: "vue-cao.svg", caption: { fr: "Modèle CAO", en: "CAD model" } }
    ]
  },
```

3. Replace the texts. `id` must be **exactly** the folder name.

Good to know:

- `status`: `"idea"`, `"in-progress"`, `"done"` or `""` (none).
- `date`: year and month, like `"2026-12"`, or `""`.
- Category filters appear as soon as there are at least two categories.
- To add a chapter, copy a `{ title: ..., text: ... }` block inside `sections`, with a comma between the two.
- A line of text that starts with `- ` becomes a bullet point.

## 7. Add photos and GIFs

1. Copy the files into the project's folder, for example `assets/projects/robot-arm/`.
2. In `content/projects.js`, add them to the gallery (a comma between lines):

```js
    gallery: [
      { file: "photo1.jpg", alt: { fr: "Le prototype sur la table", en: "The prototype on the table" }, caption: { fr: "Premier prototype", en: "First prototype" } },
      { file: "montage.gif", caption: { fr: "Montage", en: "Assembly" } }
    ]
```

To put a picture **inside a chapter**, add `media` after `text` (with a comma between them):

```js
      {
        title: { fr: "Conception", en: "Design" },
        text: { fr: ["Mon schéma de principe."], en: ["My block diagram."] },
        media: [
          { file: "schema.png", caption: { fr: "Schéma de principe", en: "Block diagram" } }
        ]
      }
```

`alt` describes the picture for people who cannot see it.

Tips: JPG for photos, PNG for screenshots, SVG for diagrams. Aim for 1600 pixels wide at most and under 500 KB per picture. GIFs are heavy: for a long animation, use an MP4 video instead.

## 8. Add a video

Two options, to put in `gallery` (or `media`):

```js
      { file: "essai.mp4", poster: "essai.jpg", caption: { fr: "Premier essai", en: "First test" } },
      { youtube: "https://youtu.be/XXXXXXXXXXX", caption: { fr: "Démonstration", en: "Demo" } }
```

- File: MP4 (H.264), in the project's folder, **25 MB at most** to upload it through GitHub's website. `poster` (optional) is the picture shown before playing.
- YouTube: best for long videos. Replace `XXXXXXXXXXX` with your video.

## 9. Write the texts in both languages

Every text that looks like `{ fr: "...", en: "..." }` has a French and an English version. Nothing is translated automatically.

- **Your sentence and presentation**, in `site-config.js`:

```js
  tagline: {
    fr: "Ta phrase courte en français",
    en: "Your short sentence in English"
  },
  intro: {
    fr: "Deux ou trois phrases sur toi.",
    en: "Two or three sentences about you."
  },
```

- **Projects**: the `fr` and `en` fields of `content/projects.js`. If one language is missing, the other is shown.
- **Buttons and menus**: `content/translations.js`. Only change the text to the **right** of the colon, in the `fr` block and in the `en` block.

## 10. Remove or replace content

| You want to | How |
| --- | --- |
| replace a picture | give the new one the same name as the old one, or change the name written in the file |
| hide a project without losing it | add the line `hidden: true,` inside its block |
| delete a project | erase its block from `{` to `},` and then its folder |
| delete the example | the same with the block `id: "exemple-projet"` (after adding yours) |
| delete a photo | erase its line in `gallery` |

Links at the bottom of the page (in `site-config.js`):

```js
  links: [
    { label: { fr: "GitHub", en: "GitHub" }, url: "https://github.com/your-username" }
  ]
```

## 11. Put the site on GitHub Pages

1. Open your repository `your-username.github.io` on github.com.
2. **Add file**, then **Upload files**.
3. Open the folder extracted from the ZIP, select **everything** (Ctrl+A) and drag the **contents** onto the page, not the folder itself. `index.html` must end up at the root of the repository.
4. **Commit changes**.
5. Check that the `.github` folder and the `.nojekyll` file are there (on a Mac, show hidden files with Cmd+Shift+period). If `.github` is missing: **Add file**, **Create new file**, type the name `.github/workflows/update-youtube.yml`, paste the content of that file, then **Commit changes**. It is only used for the automatic video.
6. **Settings**, **Pages**: the source must be **Deploy from a branch**, branch `main`, folder `/ (root)`.
7. Wait one or two minutes, open `https://your-username.github.io` and reload with **Ctrl+F5**.

For later changes, edit the file directly on GitHub (pencil ✏️) or upload only the files you changed. If you upload the whole folder again while the automatic video is running, run the task again (task 5, step 6).

---

## If something does not work

| Problem | What to check |
| --- | --- |
| Orange banner "Error in …" | a comma or a quote is missing in the file it names. On GitHub, **History** gives you the previous version |
| A picture does not show | the exact name (capitals and extension) and the right folder |
| The online site does not change | wait two minutes, **Ctrl+F5**, then look at the **Actions** tab |
| The video does not play on your computer | expected, see [START-HERE.md](START-HERE.md) |
| The Spotify player stays empty | is the playlist public? an ad blocker can also block it |
| The YouTube task is red | open it and read the message: key refused (redo step 5) or API not enabled (step 2) |
