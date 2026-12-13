# Glossary — `pick-your-ai-marketing`

**Branded copies:** [PDF, Word and web page](https://github.com/Pick-Your-AI/Knowledge-Base/tree/main/documents/glossaries/marketing)

> **Draft.** [README.md](README.md) names the marketing workstreams. The [Bluesky cover](assets/bluesky/cover.svg), [LinkedIn cover](assets/linkedin/cover.svg), and [repository guidance](AGENTS.md#repository-facts--boundaries) ground the asset and claim terminology.
> The mappings and reused IDs reference the [upper ontology](https://github.com/Pick-Your-AI/Knowledge-Base/blob/2927363c509d91bd800086ca124be5f181ae9a02/dictionary/upper.json) and [term dictionary](https://github.com/Pick-Your-AI/Knowledge-Base/blob/2927363c509d91bd800086ca124be5f181ae9a02/dictionary/terms.json) at Knowledge-Base commit `2927363c509d91bd800086ca124be5f181ae9a02`.

## Core marketing domain terms (`draft`)

| Term ID | Label | Upper class | Status | Operational definition | Source cite | Not to confuse with |
|---|---|---|---|---|---|---|
| `term.marketing.brand_kit` | brand kit | `upper.Artifact` | `draft` | Collection defining Pick Your AI’s logo, colours, type, voice, name usage, boilerplate, and image rules. The brand kit repository is the reference for Marketing. | `README.md:4` | `term.marketing.platform_cover` |
| `term.marketing.social_media` | social media | `upper.Activity` | `draft` | Marketing activity that uses social networks as channels for Pick Your AI communications. | `README.md:2`, `assets/bluesky/cover.svg:1-2`, `assets/linkedin/cover.svg:1-3` | `term.marketing.platform_channel`, `term.marketing.marketing_campaign` |
| `term.marketing.public_relations` | public relations | `upper.Activity` | `draft` | Marketing activity focused on communications with external media and press. | `README.md:2` | `term.marketing.community_outreach` |
| `term.marketing.marketing_content` | marketing content | `upper.Document` | `draft` | Text or visual material prepared to communicate about Pick Your AI to its audiences. | `README.md:2`, `assets/bluesky/cover.svg:6-8` | `term.marketing.brand_tagline` |
| `term.marketing.marketing_campaign` | marketing campaign | `upper.Activity` | `draft` | Time-bounded outreach effort coordinated around a shared marketing objective. | `README.md:2` | `term.marketing.marketing_event` |
| `term.marketing.community_outreach` | community outreach | `upper.Activity` | `draft` | Marketing activity intended to engage the Pick Your AI community. | `README.md:2` | `term.marketing.public_relations` |
| `term.marketing.marketing_event` | marketing event | `upper.Activity` | `draft` | Scheduled gathering or session through which Pick Your AI engages its audience. | `README.md:2` | `term.marketing.marketing_campaign` |
| `term.marketing.brand_tagline` | brand tagline | `upper.Document` | `draft` | The positioning copy “Build a compatible AI stack, part by part.” displayed on the Bluesky and LinkedIn covers. | `assets/bluesky/cover.svg:7-8`, `assets/linkedin/cover.svg:10-11` | `term.marketing.sourced_claim` |
| `term.marketing.brand_wordmark` | brand wordmark | `upper.Artifact` | `draft` | The project name “Pick Your AI” as rendered on cover artwork. | `assets/linkedin/cover.svg:3`, `assets/linkedin/cover.svg:9` | `term.marketing.brand_kit` |
| `term.marketing.platform_cover` | platform cover | `upper.Document` | `draft` | Primary SVG header artwork for a specific social platform. Its title and description carry the project name and positioning copy. | `assets/bluesky/cover.svg:1-2`, `assets/linkedin/cover.svg:1-3` | `term.marketing.cover_preview` |
| `term.marketing.cover_preview` | cover preview | `upper.Artifact` | `draft` | Raster render of a cover used to check the layout at a target viewport size. | `assets/bluesky/previews/360.png`, `assets/linkedin/previews/375.png` | `term.marketing.platform_cover` |
| `term.marketing.platform_channel` | platform channel | `upper.Scope` | `draft` | The intended social platform that scopes a cover’s placement and layout, such as Bluesky or LinkedIn. | `assets/bluesky/cover.svg`, `assets/linkedin/cover.svg` | `term.marketing.social_media` |
| `term.marketing.sourced_claim` | sourced marketing claim | `upper.Claim` | `draft` | A scoped public statement about Pick Your AI backed by a verifiable source. | `AGENTS.md:17` | `term.marketing.brand_tagline` |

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

The [original extraction](https://github.com/Pick-Your-AI/Knowledge-Base/issues/5#issuecomment-7499802548) and [upper ontology proposal](https://github.com/Pick-Your-AI/Knowledge-Base/issues/5#issuecomment-7499929334) include labels from cover copy and integration configuration.

- **AI stack** refers to a user-assembled `upper.Configuration` in the cover copy (`assets/bluesky/cover.svg:2`). The ontology proposal suggests `term.build.build` for this sense. **Part** and **modular components** are building-block labels in the copy and illustration (`assets/bluesky/cover.svg:2`, `assets/linkedin/cover.svg:3`).
- **Compatible** is wording in `term.marketing.brand_tagline` (`assets/bluesky/cover.svg:2`). A verified compatibility assertion needs the evidence described by `term.marketing.sourced_claim`. The ontology proposal uses `term.rule.compatibility_rule` for the machine-checkable `upper.Rule` sense.
- **Content**, **campaigns**, **events**, and **community** name marketing workstreams in `README.md:2`. They map to `term.marketing.marketing_content`, `term.marketing.marketing_campaign`, `term.marketing.marketing_event`, and `term.marketing.community_outreach`, respectively.
- **Preview** here is a layout render (`term.marketing.cover_preview`). LinkedIn preview filenames describe viewport widths. **Product preview** refers to release status.
- **Source** can mean the vector cover used to create a raster render (`term.marketing.platform_cover`) or provenance for an assertion (`upper.Evidence`).
- **Workflow terminology** belongs to integration configuration. The shared dictionary gives separate IDs to a model release (`term.model.release`), a model’s context-window capacity (`term.context.window_tokens`), and its output limit (`term.model.max_output_tokens`). Token counts and credential tokens are separate senses. The ontology proposal distinguishes provider roles such as publisher, host, and gateway.
- **Names and artwork.** `Pick Your AI` names the project, and the rendering on the cover is `term.marketing.brand_wordmark`. `pick-your-ai-marketing` identifies the repository. The tray in `assets/linkedin/cover.svg:3` describes the illustration.

## Deferred / unmerged proposal vocabulary

[PR #1](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/1) and [PR #6](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/6) propose additional marketing governance documents, templates, and campaign assets. Their terminology remains provisional while those PRs are under review.
