# Quality and verification report — Stage 1

This report separates checks that were actually performed from checks that still need a normal browser review.

## Passed static checks

- JavaScript syntax checked with `node --check` for `app.js`, `site-config.js`, `translations/fr.js` and `translations/en.js`.
- Every local script, stylesheet, icon and image path referenced by the HTML pages exists in the project.
- Every `data-i18n`, metadata, ARIA-label and alternative-text translation key used by the HTML exists in **both** language dictionaries.
- CSS stylesheet parsed with `tinycss2` without top-level parser errors.
- Both SVG assets parsed successfully as XML.
- A mocked-DOM JavaScript smoke test passed: app initialisation, language switching, mixer level updates, 72-point gear-tooth generation, gear-speed updates and pause state.
- Each HTML page contains one main landmark and one page-level `h1`.
- No project or external API key, personal identity detail or media URL has been invented.

## Implemented, but not end-to-end verified here

- Browser-language detection and persisted FR / EN selection.
- Actual mouse, touch and keyboard interaction in a rendered browser for the five native range controls.
- The visual neighbour-channel response in the rendered mixer.
- Actual rendered gear rotation and pause/resume behaviour (the JavaScript state and generated path were smoke-tested separately).
- Layout behaviour at 360 px, 768 px, 1024 px and 1440 px.
- Keyboard focus order and reduced-motion behaviour.

The local browser session available during generation blocked both local HTTP and file navigation before the pages could be rendered. A Playwright render-and-interaction run therefore could not be completed. This is an environment limitation, not evidence that the site failed; the visual and end-to-end checks above must still be performed in a regular browser before publication.

## Recommended final checks on your computer

1. Open the site with the local server command in `START-HERE`.
2. Test the home page at 360, 768, 1024 and 1440 pixels wide.
3. Switch FR → EN → FR, then navigate to another page and confirm the selected language persists.
4. Move all five mixer faders with mouse, touchscreen and keyboard.
5. Change gear speed, pause, resume and set speed to zero, then use Resume.
6. Set the gear speed to zero, then use Resume to confirm it restarts.
7. Enable the operating system's reduced-motion preference and confirm the interface remains usable.
8. Check the browser console and network panel for missing files.
