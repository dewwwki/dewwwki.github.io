# Welcome — start here

This folder contains the first structured version of your personal portfolio. It is built with **plain HTML, CSS and JavaScript**: no framework, npm installation or subscription is required.

## 1. Open the website

1. Extract the complete archive.
2. Open the extracted folder. You should see `index.html` directly at its root.
3. For a reliable local preview, open a terminal in this folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.
5. To stop the local server, return to the terminal and press `Ctrl + C`.

You can also use the **Live Server** extension in Visual Studio Code. The website is static and can be hosted on GitHub Pages.

## 2. Where to edit information

The main personalisation file is **`site-config.js`**. Use it to change your name, username, profile picture and introduction. The French and English versions of your personal introduction are stored together in this file.

Interface translations live in:

- `translations/fr.js` — French copy;
- `translations/en.js` — English copy.

The visual system is in `styles.css`. Interactive behaviour is in `app.js`.

## 3. File structure

```text
portfolio/
├── index.html                 Homepage and two interactive cards
├── creative.html              Creative section placeholder
├── engineering.html           Engineering section placeholder
├── project.html               Project-page template for Stage 3
├── styles.css                 Visual identity, responsive layout and motion
├── app.js                     Language system, mixer and gears
├── site-config.js             Personal information and configuration
├── translations/
│   ├── fr.js                  French translations
│   └── en.js                  English translations
├── assets/
│   ├── favicon.svg            Website icon
│   └── images/
│       └── profile-placeholder.svg
├── START-HERE.fr.md           French getting-started guide
├── START-HERE.en.md           This guide
├── HOW-TO-EDIT.fr.md          French editing guide
├── HOW-TO-EDIT.en.md          English editing guide
└── README.md                  Project overview
```

**Do not rename files or folders** unless you also update every path that refers to them in the HTML or JavaScript.

## 4. What is already included

- French and English interface, with first-visit browser-language detection.
- FR / EN selector that remembers the visitor's choice in the same browser.
- Configurable personal introduction and replaceable profile image.
- Two blue/violet glass panels with interactive illustrations.
- Five-channel mixing console: every fader works with a mouse, touch and keyboard.
- Three meshing gears: adjacent gears rotate in opposite directions; the speed slider controls rotation and the button pauses it.
- Working Creative and Engineering destinations with matching visual design and clear descriptions of upcoming work.
- Responsive layouts, visible keyboard focus and `prefers-reduced-motion` support.

## 5. What is intentionally planned for later stages

Development is progressive:

- **Stage 2 — Creative:** YouTube channel, featured video, optional automatic selection through the official YouTube API, and a Spotify playlist embed.
- **Stage 3 — Engineering:** filterable project archive, project data, reusable case-study pages and media galleries.
- **Stage 4 — Final polish:** broader compatibility, accessibility, performance and visual testing.

The Creative and Engineering pages do not pretend these features already exist. They provide functional destinations and clearly identify the next steps.

## 6. Publish with GitHub Pages

1. Create or open the GitHub repository that will host the website. For an address such as `https://YOUR-USERNAME.github.io`, the repository is normally named `YOUR-USERNAME.github.io`.
2. Copy the **contents** of this folder into the repository root. Do not put the website inside an extra nested folder.
3. Make sure `index.html` is directly in the repository root.
4. Upload the files with GitHub Desktop or run:

   ```bash
   git add .
   git commit -m "Build personal portfolio foundation"
   git push
   ```

5. In GitHub, open **Settings → Pages** and confirm that the correct branch and `/ (root)` folder are selected.
6. Once deployment is complete, open your repository's GitHub Pages address.

The site needs no paid server or database. Google Fonts are an optional enhancement loaded from their CDN; system-font fallbacks remain available when the network is unavailable.

## 7. Before sharing the website

- Replace `YOUR NAME` and `@YOUR_USERNAME`.
- Add a real profile photo, or keep the temporary illustration if you do not want to display one yet.
- Review both language versions of your introduction in `site-config.js`.
- Browse the website in both French **and** English.
- Check the mobile and desktop layouts.
- Never put a secret API key in public JavaScript.
