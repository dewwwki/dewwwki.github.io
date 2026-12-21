# Personal Portfolio — Foundation / Stage 1

A bilingual, responsive personal portfolio built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and requires no build process, package manager, paid hosting or backend.

## Start here

- French: [`START-HERE.fr.md`](START-HERE.fr.md)
- English: [`START-HERE.en.md`](START-HERE.en.md)
- Verification report: [`QA-REPORT.md`](QA-REPORT.md)
- Editing guide (French): [`HOW-TO-EDIT.fr.md`](HOW-TO-EDIT.fr.md)
- Editing guide (English): [`HOW-TO-EDIT.en.md`](HOW-TO-EDIT.en.md)

## Main files

- `index.html` — homepage and interactive illustrations.
- `creative.html` — Stage 2 destination page.
- `engineering.html` — Stage 3 destination page.
- `project.html` — reusable project-page placeholder for Stage 3.
- `styles.css` — shared blue/violet glass design system and responsive rules.
- `app.js` — language selection, mixer faders, gear generation/animation and small UI behaviours.
- `site-config.js` — personal configuration.
- `translations/fr.js` and `translations/en.js` — interface translations.
- `assets/` — favicon and profile placeholder.

## Preview locally

From the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish

Copy the contents of this folder into the root of your GitHub Pages repository. Keep `index.html` at the repository root. See the `START-HERE` guides for full instructions.

## Current implementation status

- **Implemented:** Stage 1 foundation, responsive homepage, FR/EN system, central personal configuration, profile placeholder, interactive five-channel mixer, interactive three-gear illustration, accessible navigation and placeholder destination pages.
- **Planned for Stage 2:** YouTube channel/featured-video presentation, optional official API automation, Spotify playlist embed.
- **Planned for Stage 3:** searchable/filterable project archive and individual case-study pages with media galleries.
- **Planned for Stage 4:** full cross-browser and visual QA, performance review and final accessibility audit.

The later-stage features are not represented as complete. No API credentials, personal profile details or media have been invented.
