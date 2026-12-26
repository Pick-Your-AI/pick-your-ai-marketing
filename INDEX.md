# Repository Index — `pick-your-ai-marketing`

> Use this index to find the files on `main`. The last section lists proposals that are still under review or closed without merging.

## Repository and social covers

| Path | Role & vocabulary scope |
|---|---|
| [README.md](README.md) | The [About section](README.md#about) explains the marketing scope and links to the brand kit. |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Branch, review and submission guidance. |
| [LICENSE](LICENSE) | MIT License (`Copyright (c) 2026 Pick Your AI`). |
| [.github/workflows/pullfrog.yml](.github/workflows/pullfrog.yml) | Manual `workflow_dispatch` Pullfrog agent runner (`pullfrog/pullfrog@v0`, `contents: read`, `id-token: write`) taking caller `prompt` and `name` inputs and listing provider API key / hosted endpoint env-var slots. |
| [.github/workflows/pullfrog-routine.yml](.github/workflows/pullfrog-routine.yml) | Automatic Pullfrog review (`pull_request_target`) of eligible pull requests into the default branch (`main`), skipping drafts and listed bots such as Dependabot. Manual `workflow_dispatch` runs from the default branch for an open, non-draft pull request. A separate job can post a comment review. |
| [.github/workflows/pullfrog-final.yml](.github/workflows/pullfrog-final.yml) | Manual `workflow_dispatch` final review of one pull request, reported as the `Pullfrog / Final merge review` check. |
| [.github/scripts/pullfrog_context.py](.github/scripts/pullfrog_context.py), [.github/scripts/pullfrog_routine.py](.github/scripts/pullfrog_routine.py), [.github/scripts/pullfrog_final.py](.github/scripts/pullfrog_final.py) | Scripts behind the two review workflows: the first collects the pull request text and diff, the other two run each review. |
| [assets/bluesky/cover.svg](assets/bluesky/cover.svg) | Vector Bluesky cover (`1500x500`) carrying `<title>Pick Your AI</title>`, `<desc>` copy, `"Build a compatible AI stack, part by part."` tagline as DM Sans outlines, the brand kit's unmodified `lockup-horizontal-on-light.svg`, and kit palette hex colors (`#0f766e`, `#ffffff`, `#fbbf24`, `#12302e`, `#13775e`). |
| [assets/bluesky/cover.jpg](assets/bluesky/cover.jpg) | Rasterized Bluesky cover render derived from `assets/bluesky/cover.svg`. |
| [assets/bluesky/previews/360.png](assets/bluesky/previews/360.png) | Bluesky avatar/crop clearance preview rendered at `360px` width. |
| [assets/bluesky/previews/600.png](assets/bluesky/previews/600.png) | Bluesky avatar/crop clearance preview rendered at `600px` width. |
| [assets/linkedin/cover.svg](assets/linkedin/cover.svg) | Vector LinkedIn cover (`1512x256`) carrying `<title>Pick Your AI</title>`, `<desc>` copy (`wordmark`, `modular components`), `"Build a compatible AI stack, part by part."` tagline as DM Sans outlines, the brand kit's unmodified `lockup-horizontal-on-dark.svg`, and kit palette hex colors (`#0f766e`, `#ffffff`, `#fbbf24`, `#eaf2f3`, `#69e5bd`). |
| [assets/linkedin/cover.png](assets/linkedin/cover.png) | Rasterized LinkedIn cover render derived from `assets/linkedin/cover.svg`. |
| [assets/linkedin/previews/375.png](assets/linkedin/previews/375.png) | Company logo clearance in a 375 px viewport (360 × 60 px preview). |
| [assets/linkedin/previews/941.png](assets/linkedin/previews/941.png) | Company logo clearance in a 941 px viewport (720 × 120 px preview). |
| [assets/linkedin/previews/1440.png](assets/linkedin/previews/1440.png) | Company logo clearance in a 1440 px viewport (792 × 132 px preview). |

## Repository artwork

| Use | File | Size |
|---|---|---|
| Social preview for a repository link | [assets/social-preview.png](assets/social-preview.png) | 1280 × 640 px |
| README banner | [docs/images/banner.png](docs/images/banner.png) | 2560 × 720 px |
| Repository card | [docs/images/card.svg](docs/images/card.svg) | 400 × 160 px |
| Source icon for all three images | [assets/icon.png](assets/icon.png) | 1024 × 1024 px |

[assets/PROMPTS.md](assets/PROMPTS.md) records the icon’s source, alt text and checksum.
[.github/showcase.yml](.github/showcase.yml) supplies the banner and card text.
[docs/images/.showcase.json](docs/images/.showcase.json) records the generated files and their checksums.

## Vocabulary and review

| Path | Role & vocabulary scope |
|---|---|
| [INDEX.md](INDEX.md) | This verified inventory of `main` files, vocabulary foundation docs, and unmerged proposals. |
| [GLOSSARY.md](GLOSSARY.md) | Draft marketing domain glossary mapped to `Knowledge-Base` `upper.*` classes, plus verbatim `term.meta.*` entries and label disambiguations. |
| [ROADMAP.md](ROADMAP.md) | Local delivery milestones grounded in issues and PRs (`#1`, `#6`, `#9`–`#13`). |
| [llms.txt](llms.txt) | Static AI-reader entry point citing pinned `Knowledge-Base`, repository boundaries, and `data-quality#9` untrusted external text inoculation. |
| [AGENTS.md](AGENTS.md) | Root agent instructions linking local vocabulary docs, `Knowledge-Base` dictionary references, factual/brand boundaries, and untrusted-text inoculation. |
| [.github/CODEOWNERS](.github/CODEOWNERS) | Scoped review ownership: the six vocabulary foundation files (`@Pick-Your-AI/lead-maintainers-marketing`) and `.brand-check.yml` exceptions (marketing leads; the brand kit owners join once they have write access here, brand kit decision 0005 and brand-kit #18). |

## Brand kit link

| Path | Role & vocabulary scope |
|---|---|
| [.github/workflows/brand-check.yml](.github/workflows/brand-check.yml) | Calls the [Pick Your AI brand kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit)'s reusable `brand-check` workflow at a pinned commit in warn mode (`contents: read`), per kit [decision 0005](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0005-enforcement.md). |

## Upstream vocabulary single source of truth

- Pinned `Pick-Your-AI/Knowledge-Base` revision: `2927363c509d91bd800086ca124be5f181ae9a02`
  - Upper ontology classes: [`dictionary/upper.json`](https://github.com/Pick-Your-AI/Knowledge-Base/blob/2927363c509d91bd800086ca124be5f181ae9a02/dictionary/upper.json)
  - Dictionary terms: [`dictionary/terms.json`](https://github.com/Pick-Your-AI/Knowledge-Base/blob/2927363c509d91bd800086ca124be5f181ae9a02/dictionary/terms.json)
- Paired `Knowledge-Base` handback target: `vocab/pick-your-ai-marketing.yaml` (`handback: draft`).

## Proposed / unmerged work (not yet on `main`)

The items below are unmerged proposals or open tracking issues and MUST NOT be treated as merged or live on `main`:

- **Initial marketing structure ([PR #1](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/1), `docs/initial-structure`):** Open (`CHANGES_REQUESTED`). Proposes workstream folders (`brand-kit/`, `social-media/`, `public-relations/`, `content/`, `campaigns/`, `community-and-events/`, `partnerships-and-outreach/`, `website-and-seo/`, `analytics/`, `legal-and-compliance/`, `assets/`), issue/PR templates, `.github/showcase.yml`, `CONTRIBUTING.md`, `AGENTS.md`, and `README.md` edits. Review fixes remain open. The owner decisions it listed are now recorded in [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/decisions) (product name: "Pick Your AI"; palette: navy and mint interfaces with the teal mark), and its `brand-kit/` draft was imported there (#15).
- **X announcement animation campaign ([PR #6](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/6), `contrib/lmvdz/twitter-gif`):** Open (`CHANGES_REQUESTED`). Proposes `campaigns/twitter-gif/` and a `campaigns/README.md` update; depends on `PR #1` and brand-lockup / copy updates.
- **Pullfrog automated review workflows ([PR #8](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/8), `pullfrog-review`):** Closed without merging. Proposed `.github/workflows/pullfrog-review.yml`, `.github/workflows/pullfrog-issue-review.yml`, and `AGENTS.md`.
- **Vocabulary freeze & `Knowledge-Base` handback (`#12`):** Open tracking issue for choosing which marketing terms to freeze. The index, glossary, CODEOWNERS and `llms.txt` issues (`#9`, `#10`, `#11`, `#13`) are closed and their files are on `main`.
