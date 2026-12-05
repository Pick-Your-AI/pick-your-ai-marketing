# Discord community brief

A six-page PDF for the Pick Your AI Discord community: what the project is building, the voice builder prototype, its data sources and how they are kept honest, what has been learned, a first data schema (a draft for discussion) and where help is wanted. Written for members and possible contributors, technical or not.

| Output                                    | Format                                            | Use                           |
| ----------------------------------------- | ------------------------------------------------- | ----------------------------- |
| `pick-your-ai-discord-brief.pdf`          | 6 pages, 210 × 279.4 mm, dark, about 1 MB         | The file to post              |
| `pick-your-ai-discord-brief-light.pdf`    | same, light theme (`--theme light`), about 1.9 MB | Optional, for printing        |
| `pick-your-ai-discord-brief-page-<n>.png` | 1588 × 2112 per page (`--png`)                    | Review, or previews in a post |

The sheet is A4 wide and US Letter tall, so it prints on either paper without cropping. Renders are **not** committed (see the [large-files policy](../../assets/large-files-policy.md)); where they are stored for the team is `not defined yet`.

## Render

```sh
cd briefs/discord-brief
npm install
npm run render -- --out <folder> --png
npm run render -- --out <folder> --theme light
```

Needs Node 20 or later and Google Chrome (or `CHROME_PATH` pointing at a Chrome or Chromium binary). The script serves the folder, prints `index.html` with `page.pdf` (`printBackground`, `preferCSSPageSize`, tagged, with links), and warns about any page whose content runs past the sheet. `npm run preview` serves it for a browser at http://127.0.0.1:5190/ (add `?theme=light`).

## Files

- [`index.html`](index.html): all copy, one `<section class="page">` per sheet, and the schema diagram as inline SVG.
- [`src/style.css`](src/style.css): page size, type and colours. The logo lockup is the CSS rebuild from [`campaigns/twitter-gif`](../../campaigns/twitter-gif/README.md); the end card on page 6 follows that animation's end card.
- `assets/`: three JPEGs, each under 150 KB. JPEG because Chrome embeds JPEG unchanged in a PDF; other formats are re-encoded losslessly and make the file several times larger.
  - `cover-cloud.jpg`: the mint particle cloud, rendered from `campaigns/twitter-gif` (`?format=wide&t=13.4` with the text layers hidden) and cropped.
  - `shot-how-calculated.jpg`, `shot-quality-price.jpg`: screenshots of the voice builder prototype (local run, 1920 × 1080, dark theme, 2026-12-04), cropped. Captioned "voice builder prototype · estimates".
- Fonts: Space Grotesk, DM Sans and IBM Plex Mono (SIL OFL 1.1) from `@fontsource`, installed by `npm install`, not committed.

## Facts and their sources

Checked on 2026-12-04. "Voice builder" paths are in [pick-your-ai-voice-builder](https://github.com/Pick-Your-AI/pick-your-ai-voice-builder) at `344e5b3` (the head of PR #3); "research" paths are the project's research workspace, which is not published.

| Statement in the brief                                                                                                             | Source                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Great AI starts with the right stack."                                                                                            | The live h1 on https://pickyour.ai/ (as in [campaigns/twitter-gif](../../campaigns/twitter-gif/README.md))                                                                                |
| Volunteer project, being set up as a non-profit; builder for complete AI stacks; unknown compatibility never treated as compatible | [brand-kit/boilerplate.md](../../brand-kit/boilerplate.md) (100 words) and its sources                                                                                                    |
| Preview with synthetic data, and it says so                                                                                        | https://pickyour.ai/ meta description "Preview with synthetic data." (fetched 2026-12-04)                                                                                                 |
| Timeline (1–4 Dec)                                                                                                                 | `git log` of the voice builder (author dates, UTC−6); marketing repo commits `dcb4fb7`, `c23f40e`, `ccf53cf`; hardware repo commits of 2026-12-03                                         |
| Lars (@lmvdz), lead maintainer                                                                                                     | Voice builder `README.md` ("Lead maintainer"); public GitHub login                                                                                                                        |
| PR states: voice builder #3 and #2, hardware #2, research #539 all open                                                            | `gh pr view` on 2026-12-04                                                                                                                                                                |
| 16 data-outreach email drafts                                                                                                      | research PR #539 file list (`docs/outreach/00-…` to `15-…`)                                                                                                                               |
| Routes: assistant app, model API, hosted open model, rented GPU, own hardware                                                      | Voice builder `README.md`                                                                                                                                                                 |
| Local only, not deployed                                                                                                           | Voice builder `README.md`, "Status"                                                                                                                                                       |
| Build figure, "How is this calculated?", Run it (untested commands), compare with cost per million tokens and break-even, quality  | `docs/DEMO_SCRIPT.md` (steps 10–14); commits `70dfaa3`, `be193ff`                                                                                                                         |
| 20-step tour, about 4.5 minutes; replay 166/171, 5 misses are borderline speech readings                                           | PR #3 description                                                                                                                                                                         |
| ElevenLabs speech, Jev interpretation; replies are templates                                                                       | Voice builder `README.md` ("Run it"); `docs/INTERACTION_MODEL.md` §1 and §8                                                                                                               |
| 51 plans / 10 vendors, 46 API sheets, 472 endpoints, AWS Price List API; snapshot 2026-12-02                                       | `docs/DATA_SOURCES.md` offers table; `app/offers/plans.json` (51), `api.json` (46), `endpoints.json` (472)                                                                                |
| 671 United Compute offers from 48 clouds (CC BY 4.0) + 105 hand-checked; rentals 2026-12-03                                        | `docs/DATA_SOURCES.md` (`rentals.json`: 776 = 671 + 105)                                                                                                                                  |
| Watt & Rack, Coloprice (CC BY 4.0); EIA, Eurostat, Ofgem                                                                           | `docs/DATA_SOURCES.md` (live prices table); `app/electricity.json` sources                                                                                                                |
| OpenRouter excluded; Vast.ai only via United Compute's CC BY                                                                       | `docs/DATA_SOURCES.md`, "Rights exclusions"                                                                                                                                               |
| Spot check 25 / 24 matched / 1 in part, wording fixed                                                                              | `app/offers/SPOTCHECK.md`                                                                                                                                                                 |
| 37 models, 16 families, 36 machines, 17 rental GPU types, 82 assumptions, 216 versions, 8 engines                                  | `app/catalog.json` (counted)                                                                                                                                                              |
| `[derived]`, "not published", "not verified"                                                                                       | `app/catalog.json` (`[derived]` notes; `price.status` `not_public` / `not_verified`); `app/candidate-view.js`                                                                             |
| 5,535 llama.cpp rows, 11 sources; smaller fits for Ollama (258), MLX (27), vLLM (100); held out by source and hardware             | `app/catalog.json` engine `calibration` notes; `docs/LOAD_MODEL.md` §7; `docs/calibration/`                                                                                               |
| 239 measured runs, 4 of them phones (LiteRT-LM cards)                                                                              | `app/measured.json` (`rows`: 239; 4 with `f: litertlm`); `docs/DATA_SOURCES.md` §5b                                                                                                       |
| Quality sources and exclusions                                                                                                     | `docs/DATA_SOURCES.md` §5c                                                                                                                                                                |
| 81 explained concepts with dated sources                                                                                           | `app/knowledge.json` (`entries`: 81, every one with `sources`)                                                                                                                            |
| Hardware PR: 72 CPUs, 93 boards, 36 systems, 25 parts and offers, 14 builds, validators                                            | hardware PR #2 description (15 parts + 10 offers = 25)                                                                                                                                    |
| Findings, page 4                                                                                                                   | As printed under each finding: `docs/LOAD_MODEL.md` §7, `docs/PICKER_ARCHITECTURE.md` §2, `docs/DATA_SOURCES.md`, `docs/INTERACTION_MODEL.md` §2–5, `app/estimator.js`, commit `f3f2b66`  |
| Jev request 26.8k → 18.4k tokens, p50 288 → 194 ms, eval unchanged                                                                 | Commit `f3f2b66` message (eval 165/171 before and after)                                                                                                                                  |
| PRO 6000 prompt reading about 4× too optimistic                                                                                    | `docs/LOAD_MODEL.md` §7; research `benchmarks/CALIBRATION.md` §6                                                                                                                          |
| Schema diagram and field table                                                                                                     | `app/catalog.json`, `app/offers/*.json`, `app/electricity.json` (95 tariffs, 3 sources), `app/measured.json`, `app/quality.json` (319 records), counted; `docs/PICKER_ARCHITECTURE.md` §2 |
| Fact pattern `{value, unit, source, checked, status}`; status `sourced` / `inferred` / `unknown`                                   | `docs/DATA_SOURCES.md` (offers: "Every number or policy row carries its source URL, the date it was checked and a status"); `app/offers/plans.json` `price`                               |
| Contract mapping: 17 v1 items (7 providers, 5 accelerators, 5 workloads), 3 launch prices; gaps                                    | Voice builder PR #2, `catalog_import/MAPPING.md` and PR description (an earlier snapshot: 20 models, 12 machines, 5 engines)                                                              |
| Proposed additions P1–P10, "draft, not posted"                                                                                     | `docs/CONTRACT_PROPOSAL_DRAFT.md`                                                                                                                                                         |
| pick-your-ai-schema: Postgres design, migrations, ID decisions, on the shared contract                                             | Its public `README.md` and repository description                                                                                                                                         |
| Data owners we are asking for permission or API access                                                                             | Research PR #539 drafts (one per data owner); nothing is stated as agreed                                                                                                                 |
| API keys for EIA, NLR, Best Buy and eBay being registered                                                                          | Status from the lead maintainer, 2026-12-04; no public record yet                                                                                                                         |

### Not used, and why

- "About 21.8k usable public benchmark rows": not found in the voice builder repository. The shipped catalog states 5,535 llama.cpp rows (plus the Ollama, MLX and vLLM fits), so the brief uses that.
- "237 measured runs plus 4 phone runs": `measured.json` holds 239 rows including the 4 phone runs (`DATA_SOURCES.md` §5b: 237 from the benchmark store, 239 with phones), so the brief says 239, 4 of them phones.
- "80 concepts": `knowledge.json` holds 81 entries, each with sources; `INTERACTION_MODEL.md` still says 80.
- No prices or speeds are stated as claims. The screenshots show them as the prototype does, captioned "voice builder prototype · estimates".
- No personal email addresses, no private repository or issue contents, no eval recordings and no names beyond public GitHub logins.

## Post text for Discord (at most 600 characters)

> Our community brief is out (6-page PDF): what Pick Your AI is building, the voice builder prototype, where our data comes from and what we leave out, what we've learned, and a first data schema, a draft for discussion. Help wanted: benchmark runs under CC0/CC BY, reviews of voice-builder #3 and hardware #2, and intros to data owners we're asking for access. pickyour.ai is a preview with synthetic data; screenshots show estimates. github.com/Pick-Your-AI

## Checklist

- [x] The project is called a volunteer project "being set up as a non-profit", never a non-profit
- [x] Preview and synthetic-data status kept where the product is described
- [x] Every count checked against the files on 2026-12-04
- [x] Links are clickable in the PDF; no page runs past the sheet
- [x] No file over 1 MB committed; fonts from npm
