# Development

## Working source

The editable game is in `stage16/Source/`. The directory name is historical; its contents include the current campaign and runtime. The public site serves the standalone build, not the source tree. The published revision at the time of this documentation update is [44d2bb0](https://github.com/Praket7/allyquest/commit/44d2bb071867122e1ace2999a4578c7c719c05c0), with the touch-control changes still in [review](https://github.com/Praket7/allyquest/pull/13). The default branch may build a different revision.

## Architecture

| Responsibility | Implementation |
| --- | --- |
| Shell, controls and exterior | `base/` |
| Campaign and objectives | `content-engine.js`, `graph-engine.js`, `graph-runtime.js`, campaign compiler |
| Walkable rooms and spatial interactions | `rooms.js`, `spatial.js`, `immersion.js` |
| NPC behavior | `autonomy.js`, `simulation.js` |
| Learning and allergy constraints | `learning.js`, `allergy.js`, ingredient investigations |
| Visual rendering | `materials.js`, `realism.js`, `motion-assets.js`, `render-performance.js` |

The standalone assembler combines the modules in a deliberate order. Later layers extend earlier functions; some patches match exact source strings. Treat asset integrity checks, build order, completion records and storage keys as compatibility contracts.

## Build and test

From the repository root, run `python scripts/build-game.py` and `python scripts/check-game.py`. The build creates `public/index.html`; the checks exercise the content and objective graph engines and current campaign validation. Browser tests are separate.

Use the [Actions workflows](https://github.com/Praket7/allyquest/actions) as the authoritative full test matrix. Browser QA requires Playwright and its browser binaries; the workflows pin compatible dependencies. Test changes to the game in real browsers and capture the affected screens. Do not infer human usability or physical-device performance from emulated browser profiles.

## Changes and publication

Keep source changes focused and use descriptive filenames and functions. Use four spaces for Python and two for JavaScript, CSS and HTML in new code; keep identifiers in their language's standard style. Avoid renaming persistent keys or patch-sensitive symbols for cosmetic reasons.

Publish only the verified `public/` directory to the existing Netlify site. Do not include local backup files, screenshots from private testing, credentials or QA-only overrides. The live build was deployed manually; automatic deployment is not configured here. Export a progress backup before changing origin.

The gameplay gallery contains compressed copies of screenshots from the exact published revision's [navigation](https://github.com/Praket7/allyquest/actions/runs/46272328633) and [touch](https://github.com/Praket7/allyquest/actions/runs/46272328598) test runs. Some routes use opt-in QA seeding to isolate the scene; screenshots are not evidence of an uninterrupted human campaign playthrough.
