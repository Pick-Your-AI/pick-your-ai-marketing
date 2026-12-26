<!-- showcase:banner:start -->
<p align="center">
  <img src="docs/images/banner.png" alt="pick-your-ai-marketing by Pick Your AI" width="100%">
</p>
<!-- showcase:banner:end -->

<!-- showcase:nav:start -->

**Pick Your AI** · [All repositories](https://github.com/Pick-Your-AI) · [Contributing](https://github.com/Pick-Your-AI/.github/blob/main/CONTRIBUTING.md) · [Security](https://github.com/Pick-Your-AI/.github/blob/main/SECURITY.md)
<!-- showcase:nav:end -->

<div align="center">

# Pick Your AI: Marketing

<!-- showcase:badges:start -->

![Type Workspace](https://img.shields.io/badge/type-Workspace-0F766E)
![License MIT](https://img.shields.io/badge/license-MIT-115E59)
<!-- showcase:badges:end -->

<!-- showcase:tagline:start -->
<!-- showcase:tagline:generated sha256=d7ba81fb545cf18f4df5ee4b39989e4988e155e48be36b322229d05417799859 -->

**Coordinate Pick Your AI social covers, campaigns, and outreach docs aligned with the Pick Your AI brand kit.**
<!-- showcase:tagline:end -->

</div>

---

## About

Marketing assets, social platform covers, and outreach documentation for Pick Your AI — covering social media, public relations, content, campaigns, community, and events.

Pick Your AI is a volunteer project that is being set up as a non-profit, building a builder for complete AI stacks inspired by PCPartPicker (the preview at [pickyour.ai](https://pickyour.ai) uses synthetic demonstration data). Canonical brand rules — logo files, colour palette, typography, voice and tone, name usage, approved boilerplate, and imagery rules — live in [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit). Marketing material in this repository follows and links to the brand kit rather than keeping a duplicate copy.

## Install

This repository stores static vector/raster social assets and Markdown documentation (no build runtime required):

```bash
git clone https://github.com/Pick-Your-AI/pick-your-ai-marketing.git
cd pick-your-ai-marketing
```

## Quick Start

1. Read [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit) (`name-and-usage.md`, `voice-and-tone.md`, `boilerplate.md`, `colours.md`, `imagery.md`) before drafting copy or visual assets.
2. Check [INDEX.md](INDEX.md) to confirm which assets and documents are merged on `main` vs open in pull requests.
3. Use the rebranded vector/raster covers under `assets/bluesky/` and `assets/linkedin/`, verifying avatar clearance with the rendered crop previews under `previews/`.

## Usage

### Assets Currently on `main`

| Path                                                                                            | Platform & format             | Dimensions                           | Notes                                                                                                                                        |
| ----------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [assets/bluesky/cover.svg](assets/bluesky/cover.svg) · [cover.jpg](assets/bluesky/cover.jpg)    | Bluesky cover (vector + JPEG) | `1500 × 500`                         | Uses unmodified `lockup-horizontal-on-light.svg`, kit palette, and outlined DM Sans tagline (`"Build a compatible AI stack, part by part."`) |
| `assets/bluesky/previews/{360,600}.png`                                                         | Bluesky crop previews         | `360 × 202`, `600 × 202`             | Verifies desktop and mobile avatar clearance                                                                                                 |
| [assets/linkedin/cover.svg](assets/linkedin/cover.svg) · [cover.png](assets/linkedin/cover.png) | LinkedIn cover (vector + PNG) | `1512 × 256`                         | Uses unmodified `lockup-horizontal-on-dark.svg`, kit palette, and outlined DM Sans tagline                                                   |
| `assets/linkedin/previews/{375,941,1440}.png`                                                   | LinkedIn crop previews        | `360 × 60`, `720 × 120`, `792 × 132` | Verifies mobile, tablet, and desktop company-logo clearance                                                                                  |

### Documentation and Governance on `main`

| Path                       | Purpose                                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [INDEX.md](INDEX.md)       | Verified inventory of files on `main` and explicit status of unmerged proposals                                         |
| [GLOSSARY.md](GLOSSARY.md) | Draft marketing domain terms mapped to `Knowledge-Base` upper-ontology classes                                          |
| [ROADMAP.md](ROADMAP.md)   | Local delivery milestones (`M1`–`M4`) grounded in open issues and PRs (branded copies in `pick-your-ai-knowledge-base`) |
| [llms.txt](llms.txt)       | Static AI-reader entry point citing repository boundaries and untrusted-text inoculation                                |
| [AGENTS.md](AGENTS.md)     | Contributor and automation rules for sourced claims, legal/preview wording, and brand compliance                        |

### Workstream Folders

| Folder                                                            | Contents                                                                                                                  |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [social-media/](social-media/README.md)                           | Channel inventory, posting guidelines, calendar and post templates, approvals, incident response, comment and DM handling |
| [public-relations/](public-relations/README.md)                   | Press kit, fact sheet, press release and media list templates, spokesperson, embargo and inbound press policies           |
| [content/](content/README.md)                                     | Blog, newsletter and changelog templates, editorial calendar                                                              |
| [campaigns/](campaigns/README.md)                                 | Launch plan template and voice-builder demo campaign skeleton                                                             |
| [community-and-events/](community-and-events/README.md)           | Talks and CFP tracker, meetup kit, demo-day script pointer                                                                |
| [partnerships-and-outreach/](partnerships-and-outreach/README.md) | Pointer to data outreach drafts and staged sending plan                                                                   |
| [website-and-seo/](website-and-seo/README.md)                     | Messaging hierarchy, page copy guidelines, social card specs, keyword research template                                   |
| [analytics/](analytics/README.md)                                 | Privacy-respecting metrics plan and UTM convention                                                                        |
| [legal-and-compliance/](legal-and-compliance/README.md)           | Trademark and name use, disclosure, licences, mailing-list privacy, non-profit wording                                    |
| [assets/](assets/README.md)                                       | Social covers, showcase artwork, screenshot/video guidelines, large-files policy                                          |

Canonical brand rules, logos, colours, typography, voice and tone, and approved boilerplate live in [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit). Issue forms: [asset request](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=asset-request.yml), [social post request](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=social-post-request.yml), and [press inquiry](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=press-inquiry.yml).

### Planned Workstreams (Not Yet Merged on `main`)

The X announcement animation campaign (`campaigns/twitter-gif/`) is tracked as an unmerged proposal in [ROADMAP.md](ROADMAP.md) and [PR #6](https://github.com/Pick-Your-AI/pick-your-ai-marketing/pull/6). Do not cite unmerged drafts as active policy or published assets.

## Development

CI runs `.github/workflows/brand-check.yml` (`Pick-Your-AI/pick-your-ai-brand-kit` reusable `brand-check` workflow at `@v1` in `warn` mode) on pull requests and pushes to `main`.

## Notes

### Copy and Brand Guardrails

- Always write **Pick Your AI** in prose, titles, and alt text (`Pick-Your-AI` only for GitHub org URLs; `pickyour.ai` only as the domain).
- Never invent social handles, follower counts, press quotes, partners, prices, or launch dates; every factual claim must cite a verified file path, issue/PR, or canonical record.
- Keep approved legal and preview wording verbatim from [pick-your-ai-brand-kit/boilerplate.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/boilerplate.md): volunteer project being set up as a non-profit (never registered non-profit, charity, tax-exempt, or 501(c)(3)); product preview uses synthetic demonstration data; independent of and inspired by PCPartPicker.

## License

MIT License. See [LICENSE](LICENSE).
