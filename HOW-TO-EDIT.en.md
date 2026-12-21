# Edit the portfolio — step-by-step guide

This guide applies to the first version of the website. Most personal changes are made in `site-config.js` or in the files inside `translations/`.

## 1. Change your name and username

Open `site-config.js` and edit:

```js
identity: {
  name: "Your first and last name",
  shortName: "Your short name",
  username: "@yourhandle",
  // ...
}
```

- `name` appears in the introduction.
- `shortName` appears in the logo and footer. Use a first name or a shorter display name.
- `username` is your public handle. You can leave it as an empty string if you do not want to show it.

Keep the quotation marks around text values. A comma separates properties, except for the final property in an object.

## 2. Replace the profile picture

1. Prepare a square image, ideally WebP, JPG or PNG.
2. Copy it into `assets/images/`.
3. In `site-config.js`, change the path:

   ```js
   profileImage: "assets/images/my-photo.webp",
   ```

4. Match the filename and capitalisation exactly.

If the path is invalid, the temporary illustration is shown instead. Avoid huge files: an optimised square image around 300–600 pixels wide is generally enough for this profile display.

## 3. Edit the tagline and introduction

Still in `site-config.js`:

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

Provide both languages. The FR / EN selector automatically displays the appropriate version.

## 4. Add YouTube and Spotify links later

The Stage 2 configuration is already reserved in `site-config.js`:

```js
creative: {
  youtube: {
    channelUrl: "https://www.youtube.com/@yourchannel",
    channelName: "Your channel name",
    featuredVideoId: "VIDEO_ID"
  },
  spotify: {
    playlistUrl: "https://open.spotify.com/playlist/PLAYLIST_ID"
  }
}
```

These fields prepare the future integration; **they do not create a player in this first stage**. Automatic video selection will require a GitHub Actions workflow and a YouTube Data API key stored in GitHub repository secrets, never in `app.js` or `site-config.js`.

The planned scope is YouTube and Spotify. Do not add Twitch or TikTok to this configuration.

## 5. Edit interface translations

Open `translations/fr.js` or `translations/en.js`. Text is organised by page and component: `home`, `creative`, `engineering`, `project`, and so on.

Example:

```js
home: {
  hero: {
    greeting: "Hello, I'm"
  }
}
```

Only edit the value inside the quotation marks. Keep property names, braces and commas intact: the JavaScript uses those keys to find each translation. After editing, reload the page and test both languages.

## 6. Add media

- Profile images: `assets/images/`.
- For future project media, create a dedicated folder for each project, for example `assets/images/projects/project-name/`.
- GIFs can be added as ordinary images to a future gallery.
- Large videos should be embedded from a suitable service rather than committed directly to the GitHub repository.

This media structure is a preparation convention; the project gallery will be implemented in Stage 3.

## 7. Change colours and effects

In `styles.css`, start with the `:root` block at the very top of the file:

- `--bg`: overall background;
- `--blue` and `--blue-strong`: blue accents;
- `--violet` and `--violet-strong`: violet accents;
- `--ink`: main text;
- `--muted`: secondary text.

Spacing, corner radii and shadows are also defined as variables. Change one variable at a time, then inspect desktop and mobile layouts.

## 8. Understand the interactions

- The five mixer faders are in `index.html`. Their initial positions are the `value` attributes on the `input` elements.
- The gears are drawn as SVG in `index.html`. `app.js` generates their tooth profile and controls speed and pause state.
- Reveal animations and card lighting are handled by `app.js` and `styles.css`.

For accessibility, do not remove the range labels or `:focus-visible` styles. Animations must continue to respect `prefers-reduced-motion`.

## 9. Add a project in Stage 3

The configuration already contains `engineering.projects: []`, but the archive is not active yet. In Stage 3, each project will be able to receive a unique ID, title, category, status, summary, detailed text and media paths.

Do not add a link to a project until its data or page exists; this avoids broken links.

## 10. Common troubleshooting

**The page does not show the updated text.** Check quotation marks, commas and braces in the edited file, then perform a full reload.

**The profile picture does not appear.** Check that the file is in `assets/images/` and that the path exactly matches `profileImage`.

**The FR / EN button does not remember the choice.** Check whether the browser blocks local storage. Language switching should still work during the current page view.

**Styles or scripts appear to be missing.** Make sure `styles.css` and `app.js` are beside `index.html`, and that the `assets/` and `translations/` folders have not been moved.

**The font does not match the design.** Bricolage Grotesque and Instrument Sans are loaded from Google Fonts. Without access to that CDN, system-font fallbacks are used.

**The browser console shows an error.** Open developer tools (`F12`), check the Console tab, and first verify the filename and line number shown.
