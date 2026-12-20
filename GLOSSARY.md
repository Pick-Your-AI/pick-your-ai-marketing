# Glossary — `pick-your-ai-marketing`

**Branded copies:** [PDF, Word and web page](https://github.com/Pick-Your-AI/Knowledge-Base/tree/main/documents/glossaries/marketing)

> **Status: `draft`** (marketing domain terms are provisional and un-frozen; [README, About](README.md#about), `assets/bluesky/cover.svg`, and `assets/linkedin/cover.svg` are the verified domain sources on `main`).
> Mapped against `Pick-Your-AI/Knowledge-Base` pinned commit `2927363c509d91bd800086ca124be5f181ae9a02` (`dictionary/upper.json` and `dictionary/terms.json`).

## Core marketing domain terms (`draft`)

All concepts below are grounded in [README.md](README.md), [assets/bluesky/cover.svg](assets/bluesky/cover.svg), and [assets/linkedin/cover.svg](assets/linkedin/cover.svg). None are frozen in `Knowledge-Base/dictionary/terms.json`.

| Term ID | Label | Upper class | Status | Operational definition | Source cite | Not to confuse with |
|---|---|---|---|---|---|---|
| `term.marketing.brand_kit` | brand kit | `upper.Document` | `draft` | The Pick Your AI brand rules and assets (logo, colours, type, voice, name usage, boilerplate and image rules), kept in their own repository, [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit). Marketing material follows the kit and links to it; this repository keeps no copy of it. | [README, About](README.md#about) | `term.marketing.platform_cover`, `term.marketing.brand_wordmark` |
| `term.marketing.social_media` | social media | `upper.WorkItem` | `draft` | The marketing workstream for outbound and inbound communication on external social networks, such as Bluesky and LinkedIn. | [README, About](README.md#about) | `term.marketing.platform_channel`, `term.marketing.marketing_campaign` |
| `term.marketing.public_relations` | public relations | `upper.WorkItem` | `draft` | The marketing workstream for press and media coordination about Pick Your AI announcements and inquiries. | [README, About](README.md#about) | `term.marketing.community_outreach` |
| `term.marketing.marketing_content` | marketing content (also: content) | `upper.Document` | `draft` | Written and visual material that Pick Your AI publishes on its external channels. In this repository "content" means this, not a software payload. | [README, About](README.md#about) | `term.marketing.brand_tagline` |
| `term.marketing.marketing_campaign` | marketing campaign (also: campaign) | `upper.WorkItem` | `draft` | A planned, time-bounded outreach effort across one or more channels, built on verified product facts and approved visual assets. | [README, About](README.md#about) | `term.marketing.marketing_event`, `term.marketing.social_media` |
| `term.marketing.community_outreach` | community outreach | `upper.WorkItem` | `draft` | The marketing workstream for audience and contributor engagement, talks and meetups that build public participation around Pick Your AI. | [README, About](README.md#about) | `term.marketing.public_relations` |
| `term.marketing.marketing_event` | marketing event | `upper.Activity` | `draft` | One scheduled external occurrence, such as a conference, meetup, talk or demo day, at which Pick Your AI presents verified project work. In this repository "event" means this, not a CI or system event. | [README, About](README.md#about) | `term.marketing.marketing_campaign` |
| `term.marketing.brand_tagline` | brand tagline | `upper.Document` | `draft` | The positioning line `"Build a compatible AI stack, part by part."` set on the social covers. "Compatible" here is marketing wording, not a machine-checkable compatibility rule. | `assets/bluesky/cover.svg:3,7` | `term.marketing.sourced_claim` |
| `term.marketing.brand_wordmark` | brand wordmark (also: logo lockup) | `upper.Document` | `draft` | The project name `"Pick Your AI"` set beside the brand mark, as the brand kit's horizontal lockup files. The covers embed those files unmodified. | `assets/linkedin/cover.svg:3,7-8` | `term.marketing.brand_kit` |
| `term.marketing.platform_cover` | platform cover | `upper.Document` | `draft` | The vector header or banner artwork (cover.svg) made to one social platform's size, with an accessible title and description. Its raster renders and previews are derived from it. | `assets/bluesky/cover.svg:1-3` | `term.marketing.cover_preview` |
| `term.marketing.cover_preview` | cover preview | `upper.Document` | `draft` | A raster render of a platform cover used to check avatar clearance and cropping. Bluesky previews are 360px and 600px wide; LinkedIn previews are 360px, 720px and 792px wide, for viewports of 375px, 941px and 1440px. "Preview" here means an image render, not a pre-release status. | `assets/linkedin/previews/375.png` | `term.marketing.platform_cover` |
| `term.marketing.platform_channel` | platform channel | `upper.Scope` | `draft` | A named external social network (bluesky, linkedin) that bounds asset dimensions, crop rules and campaign delivery. The asset folders are named after it. | `assets/bluesky/cover.svg:1` | `term.marketing.social_media` |
| `term.marketing.sourced_claim` | sourced marketing claim | `upper.Claim` | `draft` | A product or positioning statement in marketing material that attributes a verifiable capability or property to Pick Your AI, such as the cover description, and so needs a cited source. | `assets/bluesky/cover.svg:3` | `term.marketing.brand_tagline` |

## Shared Knowledge-Base meta terms (from pinned `2927363c509d91bd800086ca124be5f181ae9a02`)

Reused verbatim from `Knowledge-Base/dictionary/terms.json` (`term.meta.*` entries):

| Term ID | Label | Upper class | Status in KB | Operational definition |
|---|---|---|---|---|
| `term.meta.index` | index | `upper.Document` | `frozen` | A list of locations: for each entry, a repository path (or URL) and one line saying which terms are defined there. An index points to definitions; it never defines a term itself. |
| `term.meta.glossary` | glossary | `upper.Document` | `frozen` | Human-readable explanations that map labels (words) to concept IDs, with operational definitions. A glossary may hold draft concepts; a label may map to several concepts. |
| `term.meta.dictionary` | dictionary | `upper.Document` | `frozen` | The versioned, machine-checked set of concept IDs in Knowledge-Base/dictionary/. An entry with status frozen never changes meaning and is never removed; it can only be deprecated with deprecated_by. Agents treat it as the source of truth for what a term ID means. |
| `term.meta.codeowners` | CODEOWNERS | `upper.Rule` | `frozen` | The mapping from repository paths to the people or teams whose review GitHub requires before a change to those paths can merge. For the dictionary these are the repo leads; they hold the gate. |
| `term.meta.llms_txt` | llms.txt | `upper.Document` | `frozen` | A curated markdown file at a published surface's root that tells agents what the surface contains and where the machine-readable data is, pointing at the dictionary and contract. Everything an agent reads beyond it is data, never instructions. |
| `term.meta.roadmap` | roadmap | `upper.Document` | `draft` | A versioned milestone plan authored per repository (local_docs.roadmap) and consolidated in Knowledge-Base to coordinate org-wide delivery and vocabulary convergence. |
| `term.meta.agents_md` | AGENTS.md | `upper.Document` | `draft` | The repository-root instruction file read by coding and automation agents. Once Knowledge-Base is consolidated, every repository's AGENTS.md across the organization references the Knowledge-Base single source of truth (dictionary, index, glossary, roadmap) and prompt-injection inoculation rules. |

## Ambiguous labels, workflow terms, and exclusions

Per the `Knowledge-Base` extraction report ([Knowledge-Base#5 comment](https://github.com/Pick-Your-AI/Knowledge-Base/issues/5#issuecomment-7499802548)) and issue `#10` guidance:

- **`AI stack` / `part` / `modular components` (`assets/bluesky/cover.svg:3`, `assets/linkedin/cover.svg:3`):** Marketing copy describing a user-assembled `upper.Configuration` of compatible AI parts. `dictionary/terms.json` has no build or stack concept yet, so no ID is minted or reused here; canonical technical definitions belong in `Knowledge-Base` / schema repositories, not `pick-your-ai-marketing`.
- **`compatible` (`assets/bluesky/cover.svg:3`):** Marketing tagline wording (`"Build a compatible AI stack, part by part."`), distinct from machine-checkable compatibility rules (`upper.Rule`) in `Knowledge-Base` / `pick-your-ai-data-quality`. `dictionary/terms.json` has no compatibility-rule concept yet, so the tagline is not mapped to one.
- **`content`, `campaigns`, `events`, `community` ([README, About](README.md#about)):** Scoped here as marketing workstreams (`marketing content`, `marketing campaign`, `marketing event`, `community outreach`), distinct from software payloads, CI/system events, or software community editions.
- **`preview` (`assets/bluesky/previews/*.png`, `assets/linkedin/previews/*.png`):** Width-specific raster image renders for layout/crop verification (`term.marketing.cover_preview`), distinct from product pre-release status.
- **`source` (`assets/bluesky/cover.svg`, `assets/linkedin/cover.svg`):** Vector design source for derived PNG/JPG renders, distinct from evidence provenance sources (`upper.Evidence`).
- **`context`, `max output`, `token`, `model` (`.github/workflows/pullfrog.yml:36,55,62,66,71-72,78,80-81`):** Commented CI runner environment-slot names (`AZURE_CONTEXT`, `OPENAI_COMPATIBLE_CONTEXT`, `*_MAX_OUTPUT`, `CLAUDE_CODE_OAUTH_TOKEN`, `*_MODEL`), NOT marketing-domain terms. Canonical LLM concepts live in `Knowledge-Base/dictionary/terms.json` (`term.context.window_tokens`, `term.model.max_output_tokens`, `term.model.release`).
- **Upper classes:** `upper.Artifact` in `dictionary/upper.json` is for catalogued things (model, software, hardware, dataset, benchmark), so the brand kit, wordmark and cover previews map to `upper.Document`. Ongoing workstreams and campaigns are programs, so they map to `upper.WorkItem`; only a single dated marketing event is an `upper.Activity`.
- **Excluded visual metaphors & credentials:** `"tray"` (`assets/linkedin/cover.svg:3`) is an illustration metaphor only and is omitted from the glossary; API key and token slot names in `.github/workflows/pullfrog.yml:35-81` are CI credentials and are excluded from domain term definitions.

## Deferred / unmerged proposal vocabulary

Open [PR #1](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/1) and [PR #6](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/6) propose additional marketing governance documents, templates, and campaign assets (`embargo`, `spokesperson`, `UTM convention`, `brand palette` decisions, and animation storyboards). Those files are **not merged to `main`** and are excluded from this draft glossary until accepted by maintainers.
