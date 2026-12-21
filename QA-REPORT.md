# Quality and verification report — Stage 2

This report separates checks that were run successfully from integrations that still need your own credentials or a public deployment.

## Tested and working

### Code and project structure

- `node --check` passed for `app.js`, `site-config.js`, both translation files and `scripts/update-featured-video.mjs`.
- `styles.css` parsed with `tinycss2` without top-level parser errors.
- Every local HTML script, stylesheet, icon and image reference points to an existing file.
- Every translation key used by the HTML (`data-i18n`, title, content, ARIA-label and alt-text attributes) exists in both French and English dictionaries.
- Both SVG assets parsed successfully as XML.
- Every HTML page contains one `<main>` landmark and one page-level `<h1>`.
- The GitHub Actions workflow parses as YAML.
- The YouTube updater was run without `YOUTUBE_API_KEY`; it exited safely and left `data/featured-video.json` unchanged.

### Isolated Chromium browser tests

The pages were rendered in Chromium in an isolated in-memory test page. This avoids the environment's restriction on direct `file://` and local HTTP navigation. External font and media requests were blocked during these tests, so these checks validate the local layout and JavaScript behaviour rather than the live third-party services.

- Homepage and Creative page were checked at **360 px, 768 px, 1024 px and 1440 px**. No horizontal overflow was found at those widths.
- The mobile navigation bar was checked at 360 px and now sits below the header, within the viewport.
- A mixing-console fader input updated its channel level.
- The gear-speed control updated the gear animation duration.
- The FR / EN selector changed the page language and translated the relevant Creative labels.
- Mock YouTube API data populated the channel name, featured-video title, view count, publication date and player URL.
- The exact configured YouTube channel and Posts links were present.
- The Spotify embed URL was built from the supplied playlist ID and contains no autoplay parameter.
- The featured-video empty state and manual video-ID fallback were tested separately.
- No JavaScript page errors were recorded in the main isolated browser test.

## Implemented, but requires configuration

- **Automatic YouTube selection:** add a repository Actions secret named `YOUTUBE_API_KEY` after enabling YouTube Data API v3 for a Google Cloud project. The updater selects the upload with the highest public view count; likes break a tie. It scans the uploads playlist, reads statistics in batches of 50 and has a 100,000-upload safety limit. If a run fails, it does not overwrite the previous JSON result.
- **Manual featured video:** set `creative.youtube.featuredVideoId` in `site-config.js` to an 11-character YouTube video ID. This is the fallback when the JSON has no usable video.
- **Personal identity:** name, username and profile photo remain placeholders because no public identity details or profile photo were supplied.

## Not fully verified here

- The YouTube Data API was not called with a real key, and the GitHub Actions workflow was not run in your repository.
- The actual YouTube and Spotify iframe content/playback could not be checked because external network requests were blocked in the isolated browser environment. The embed URLs and controls were checked locally.
- A normal browser navigation to the local `file://` or local HTTP server was blocked by the execution environment. The in-memory Chromium render was successful, but you should still open the extracted project with the local server described in `START-HERE` and inspect it in your own browser.
- Touchscreen hardware, screen-reader behaviour, Safari and Firefox have not been tested.
- The font families are still requested from Google Fonts rather than bundled as local font binaries. CSS fallback fonts are provided, but fully self-hosted fonts remain a possible follow-up improvement.
- The Stage 3 engineering catalogue and generated project case-study pages are intentionally not implemented yet.

## Before publishing

1. Replace the personal placeholders in `site-config.js` and add a real profile photo if you want one.
2. Open the extracted folder with `python -m http.server 8000`, then visit `http://localhost:8000`.
3. Test the actual Spotify playlist and YouTube links in a normal browser.
4. Add the optional `YOUTUBE_API_KEY` secret and manually run the workflow once if you want automatic featured-video selection.
5. Test keyboard operation, touch input, reduced-motion settings and browser console messages on your own devices.
6. Push the project contents to the root of your GitHub Pages repository. This archive has not been pushed or deployed for you.
