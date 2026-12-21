# Welcome — start here

This folder contains the first two stages of your personal portfolio. It is built with **plain HTML, CSS and JavaScript**. No framework, npm installation or paid hosting is required.

## 1. Open the website

1. Extract the complete ZIP archive.
2. Open the extracted folder. You should see `index.html` directly at its root.
3. For a reliable local preview, open a terminal in this folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.
5. To stop the local server, return to the terminal and press `Ctrl + C`.

A local server is recommended because the featured-video information is loaded from a JSON file.

## 2. Where to edit information

The main personalisation file is **`site-config.js`**. Use it to change your name, username, profile image, introduction, YouTube links and Spotify playlist URL.

Interface translations live in:

- `translations/fr.js` — French text;
- `translations/en.js` — English text.

The visual system is in `styles.css`. Interactive behaviour is in `app.js`.

## 3. File structure

```text
portfolio/
├── index.html
├── creative.html
├── engineering.html
├── project.html
├── styles.css
├── app.js
├── site-config.js
├── translations/
│   ├── fr.js
│   └── en.js
├── data/
│   └── featured-video.json
├── scripts/
│   └── update-featured-video.mjs
├── .github/workflows/
│   └── update-featured-video.yml
├── assets/
│   ├── favicon.svg
│   └── images/profile-placeholder.svg
├── START-HERE.fr.md
├── START-HERE.en.md
├── HOW-TO-EDIT.fr.md
├── HOW-TO-EDIT.en.md
├── QA-REPORT.md
└── README.md
```

**Do not rename files or folders** unless you also update every path that refers to them in the HTML or JavaScript.

## 4. What is included

- French and English interface, browser-language detection and a remembered FR / EN choice.
- Configurable personal introduction and replaceable profile image.
- Two blue/violet glass panels on the homepage.
- Five-channel mixing console and three intermeshing gears.
- Responsive navigation and accessible Creative / Engineering destinations.
- Creative page with your YouTube channel and Posts links.
- Featured-video area, with optional automatic selection or a manual ID fallback.
- Official Spotify playlist embed. Visitors decide when playback starts; the site does not autoplay music.

## 5. Enable automatic YouTube video selection (optional)

The site works without this feature. To have the website automatically highlight your most-viewed upload:

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project and enable **YouTube Data API v3**.
3. Create an API key. Restrict it to YouTube Data API v3 if the key restrictions available in your Google Cloud project allow it.
4. Open your website repository on GitHub.
5. Go to **Settings → Secrets and variables → Actions**.
6. Select **New repository secret**.
7. Use the exact name `YOUTUBE_API_KEY` and paste the key as its value.
8. Open the **Actions** tab and run **Refresh featured YouTube video** with **Run workflow** to test it.

The workflow also runs once a week. It scans the channel's uploads playlist using the official API, selects the video with the highest public view count (likes break ties), updates `data/featured-video.json` and commits that JSON file. The API key remains in GitHub Secrets and is never published in the website files.

If you do not add the secret, the workflow skips the update without deleting existing data. You can still set a manual fallback video ID in `site-config.js`, or leave the featured-video area empty until you choose one.

## 6. Publish with GitHub Pages

1. Create or open the GitHub repository that will host the website. For an address such as `https://YOUR-USERNAME.github.io`, the repository is normally named `YOUR-USERNAME.github.io`.
2. Copy the **contents** of this folder into the repository root. Do not put the website inside an extra nested folder.
3. Make sure `index.html` is directly in the repository root.
4. Upload the files with GitHub Desktop or run:

   ```bash
   git add .
   git commit -m "Build personal portfolio stage 2"
   git push
   ```

5. In GitHub, open **Settings → Pages** and confirm the correct branch and `/ (root)` folder are selected.
6. After the Pages deployment completes, open your GitHub Pages address.

## 7. What is planned next

- **Stage 3 — Engineering:** filterable project archive, project data, reusable case-study pages and media galleries.
- **Stage 4 — Final polish:** browser compatibility, accessibility, performance and visual review at the required screen sizes.

## 8. Before sharing the website

- Replace `YOUR NAME` and `@YOUR_USERNAME` in `site-config.js`.
- Add a real profile photo, or keep the placeholder.
- Review both language versions of your introduction.
- Test the website in French and English.
- Check the mobile and desktop layouts.
- Never put a secret API key in public JavaScript or commit it to the repository.
