# Announcement animation for X (Twitter)

A 13.8-second loop that says one thing: Pick Your AI helps you find an AI setup that fits you, and the voice builder prototype lets you say what you need. It renders to:

| File                                          | Size                   | Use                                     |
| --------------------------------------------- | ---------------------- | --------------------------------------- |
| `pick-your-ai-1080x1080.mp4`                  | 1080×1080, 30 fps      | Square post                             |
| `pick-your-ai-1600x900.mp4`                   | 1600×900, 30 fps       | Landscape post                          |
| `pick-your-ai-720.gif`                        | 720×720, ≤ 15 MB       | GIF fallback, loops                     |
| `poster-1080x1080.png`, `poster-1600x900.png` | full size              | Video cover (end card)                  |
| `check-<format>-<t>.png`                      | full size              | Six review frames per format            |
| [`poster.png`](poster.png)                    | 1080×1080, 256 colours | The only render committed here (< 1 MB) |

Renders are **not** committed (see the [large-files policy](../../assets/large-files-policy.md)). Where they are stored for the team is `not defined yet`.

## Render

```sh
cd campaigns/twitter-gif
npm install
npm run render -- --out <render folder>
```

Needs Node 20 or later, Google Chrome (or `CHROME_PATH` pointing at a Chrome or Chromium binary) and `ffmpeg` on `PATH`. The render is deterministic: for each frame it seeks the timeline to `t = frame / 30`, draws it in headless Chrome with software WebGL (SwiftShader), captures it and pipes it to ffmpeg. It writes a lossless master (`master-<format>.mkv`, deleted at the end unless you pass `--keep-masters`) and encodes everything else from it:

- MP4: H.264, `yuv420p`, CRF 18, BT.709 tags, `+faststart`, 30 fps.
- GIF: its own square master at 15 fps with a lighter cloud (`?gif`: fewer, larger, brighter points and no soft glow, because a GIF grows with every pixel that changes), scaled to 720 px, `palettegen` + `paletteuse` (`sierra2_4a`), looping. It steps down from 256 colours until the file is at most 15 MB.

Other commands:

- `npm run render -- --out <dir> --still 1.6,8.2` renders single moments as PNGs.
- `npm run render -- --out <dir> --format wide` renders one format.
- `npm run preview` serves the page; open `?format=square&play` to watch it in real time, `?format=wide&t=8.2` for one moment, or add `&gif` to see the GIF's lighter cloud.

## Editing

- [`src/config.js`](src/config.js) holds all copy, timings (seconds), both layouts and the plate's parts. Re-time a beat there and re-render.
- [`src/cloud.js`](src/cloud.js) is the mint particle cloud (WebGL2), [`src/plate.js`](src/plate.js) the isometric build plate, [`src/main.js`](src/main.js) the timeline (`seek(t)`), [`src/style.css`](src/style.css) the type and colours.
- The seed (`SEED` in `config.js`) fixes the cloud, the word particles and the plate targets. Every motion runs on one loop phase, so the last frame flows into the first.

## Story

| Time (s)    | Beat      | On screen                                                                                                                                                                                               |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 – 2.8     | Hook      | "There’s a lot of AI." The cloud swirls; the words apps, APIs, hosted models, GPUs, hardware drift through it as particles.                                                                             |
| 2.9 – 5.4   | Turn      | "Say what you need." A tag "Voice builder demo · prototype" (kept visible through 11.0 s) and a chip with a mic glyph types "I want to run the new Qwen model at home". The cloud gathers.              |
| 5.2 – 8.8   | Build     | The cloud condenses onto an isometric build plate; four parts snap in, labelled model, machine, engine, cost. No numbers. The prototype tag stays on screen.                                            |
| 8.9 – 11.0  | Shortlist | "Compare the ways to run it." Three route names: App, API, Your own machine; a check and "fits" on Your own machine, with the "Voice builder demo · prototype" tag visible through the whole shortlist. |
| 11.2 – 13.8 | End card  | The brand kit's horizontal lockup (`logo/lockup-horizontal-on-dark.svg`, "Pick Your AI"), the headline "Great AI starts with the right stack.", `pickyour.ai`, "A volunteer project · preview".         |

## On-screen facts and their sources

Checked on 2026-12-04.

| On screen                                                                     | Source                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Pick Your AI" (prose name)                                                   | [pick-your-ai-brand-kit/name-and-usage.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/name-and-usage.md) and [decision 0002](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0002-logo-and-name.md)                                                                                                                                                         |
| Logo lockup: horizontal lockup ("Pick Your AI", teal "P" tile with amber dot) | [pick-your-ai-brand-kit `logo/lockup-horizontal-on-dark.svg`](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/logo/lockup-horizontal-on-dark.svg) (copied unmodified into [`lockup-horizontal-on-dark.svg`](lockup-horizontal-on-dark.svg) per [decision 0002](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0002-logo-and-name.md)). No vendor logo is shown. |
| `pickyour.ai`                                                                 | Live, HTTP 200 on 2026-12-04 (headless Chrome)                                                                                                                                                                                                                                                                                                                                                               |
| "Great AI starts with the right stack."                                       | The live h1 on https://pickyour.ai/ (2026-12-04), line break and accent as the site sets them                                                                                                                                                                                                                                                                                                                |
| apps, APIs, hosted models, rented GPUs, your own hardware                     | [pick-your-ai-voice-builder README](https://github.com/Pick-Your-AI/pick-your-ai-voice-builder#readme): "Say what you need and it compares the ways to run it: apps, APIs, hosted models, rented GPUs and local hardware". The hook's drifting words are a decorative paraphrase.                                                                                                                            |
| "Say what you need." / "Compare the ways to run it."                          | Same README sentence                                                                                                                                                                                                                                                                                                                                                                                         |
| "Voice builder demo · prototype"                                              | Same README: "Prototype, local only (not deployed)"; it takes speech or clicks and typing                                                                                                                                                                                                                                                                                                                    |
| "I want to run the new Qwen model at home"                                    | Example caption: the voice builder's own input placeholder, `app/index.html` ("Or type: I want to run the new Qwen model at home"). Shown as a demo, with no result claimed.                                                                                                                                                                                                                                 |
| model · machine · engine · cost; App · API · Your own machine; "fits"         | Illustrative labels in a demo of the prototype. No figures, prices, speeds or results.                                                                                                                                                                                                                                                                                                                       |
| "A volunteer project · preview"                                               | Status wording in [AGENTS.md](../../AGENTS.md) and [voice-and-tone.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/voice-and-tone.md); "Preview with synthetic data" is the live page's meta description. No non-profit claim is made.                                                                                                                                                  |
| Colours and fonts                                                             | [pick-your-ai-brand-kit/colours.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/colours.md) (website dark theme tokens) and [typography.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/typography.md): Space Grotesk, DM Sans, IBM Plex Mono (SIL OFL 1.1, installed from `@fontsource`, not committed)                                                           |
| The mint cloud                                                                | Re-implemented after `pick-your-ai-website` branch `feat/landing-live-marble` (19b966e) `src/features/landing/cloud.ts` and `pick-your-ai-voice-builder` `app/cloud.js` (palette, fBm drift, murmuration, morph onto the bench outline)                                                                                                                                                                      |

### Not used, and why

- "Find AI that fits you." and "Discover what's out there, see how it fits, build what's right." are on the unmerged website branch `feat/landing-live-marble`, not on the live site. The live h1 is used instead.
- "Compare every way to run it." was replaced with the README's own wording, "the ways to run it": "every" has no source.
- No prices, speeds, benchmark figures, user counts, dates, partners or vendor logos appear. The cost part is a level bar with no figures.

## Post copy (drafts, at most 280 characters)

1. Pick Your AI is a volunteer project building an AI stack builder. Video shows our local voice builder prototype (not deployed yet; not on pickyour.ai). It compares apps, APIs, hosted models, rented GPUs & local hardware. Site: pickyour.ai (preview, synthetic data).
2. Great AI starts with the right stack. On pickyour.ai (preview with synthetic data), choose models, infrastructure, retrieval and operations components in one place with rule-based compatibility checks. A volunteer project being set up as a non-profit.
3. Want to run a model locally, or use an app, API, or hosted model instead? We are prototyping a voice builder (local prototype, not deployed yet — not on pickyour.ai) that compares the ways to run it. Pick Your AI is a volunteer project; pickyour.ai is a preview.
