# Personal Portfolio — Foundation + Creative / Stage 2

A bilingual, responsive personal portfolio built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and does not require a framework, package manager, paid hosting or backend.

## Start here

- French: [`START-HERE.fr.md`](START-HERE.fr.md)
- English: [`START-HERE.en.md`](START-HERE.en.md)
- Editing guide (French): [`HOW-TO-EDIT.fr.md`](HOW-TO-EDIT.fr.md)
- Editing guide (English): [`HOW-TO-EDIT.en.md`](HOW-TO-EDIT.en.md)
- Verification report: [`QA-REPORT.md`](QA-REPORT.md)

## Main files

- `index.html` — homepage and interactive mixer / gears.
- `creative.html` — YouTube channel, featured-video area and Spotify playlist.
- `engineering.html` — Stage 3 destination page; project catalogue is not active yet.
- `project.html` — reusable project-page placeholder for Stage 3.
- `styles.css` — shared blue/violet glass design system and responsive rules.
- `app.js` — language selection, homepage interactions and Creative embeds.
- `site-config.js` — personal details and the YouTube / Spotify links.
- `translations/fr.js` and `translations/en.js` — all interface translations.
- `data/featured-video.json` — public metadata used by the featured-video area.
- `scripts/update-featured-video.mjs` — optional official YouTube Data API updater.
- `.github/workflows/update-featured-video.yml` — weekly/manual GitHub Actions workflow.
- `assets/` — favicon and profile placeholder.

## Preview locally

From the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Using a local server is recommended because the featured-video metadata is loaded from a JSON file.

## Stage 2 — YouTube and Spotify

The YouTube channel ID, channel URL, Posts URL and Spotify playlist URL supplied for this project are already saved in `site-config.js`. The Spotify player uses Spotify's official playlist embed. It does not request autoplay; visitors control playback themselves.

The featured-video area can use either:

1. **Automatic selection (optional):** a GitHub Actions workflow uses the official YouTube Data API. It selects the public upload with the highest view count; likes break a tie. The result is stored in `data/featured-video.json` and committed to the repository.
2. **Manual fallback:** set `creative.youtube.featuredVideoId` in `site-config.js` to an 11-character YouTube video ID. This is used when no API result is available.

To enable automatic selection, create a YouTube Data API v3 key and add it to the GitHub repository as an Actions secret named `YOUTUBE_API_KEY`. Never put the key in `site-config.js`, `app.js`, a workflow file or any other public file. Without the secret, the workflow safely leaves the existing JSON alone, and the page still works with the manual fallback or an empty featured-video state.

The updater scans the channel's uploads playlist and retrieves video statistics in batches of 50. It stops safely if the playlist exceeds 100,000 uploads. The workflow runs weekly rather than on every visitor page view; the actual request count depends on how many uploads the channel has and on the quota available to your Google Cloud project.

## Current implementation status

- **Implemented:** Stage 1 foundation, responsive bilingual homepage, configurable personal information, interactive mixer and gears, functional navigation and placeholder destination pages.
- **Implemented:** Stage 2 YouTube channel / Posts links, responsive official Spotify playlist embed, featured-video player area, manual video fallback and optional API updater workflow.
- **Requires configuration:** the optional `YOUTUBE_API_KEY` GitHub secret; real name, username and profile photo remain placeholders until supplied.
- **Not implemented yet:** Stage 3 project catalogue and generated case-study pages.
- **Browser checks passed in an isolated Chromium render:** homepage and Creative layout at 360 px, 768 px, 1024 px and 1440 px; key mixer/gear interactions; bilingual switching; mocked featured-video data; and empty/manual fallback states. See `QA-REPORT.md` for test boundaries.

## Font note

The design uses Bricolage Grotesque for headings and Instrument Sans for interface/body text through the Google Fonts stylesheet. Local system-font fallbacks are configured. The font binaries are not bundled in this archive yet, so those two preferred typefaces require the Google Fonts request to succeed.

## Publish

Copy the **contents** of this folder into the root of your GitHub Pages repository. Keep `index.html` directly in the repository root. See both `START-HERE` guides for complete instructions.
