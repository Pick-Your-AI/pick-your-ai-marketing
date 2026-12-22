# Assets

## What belongs here

Small, approved marketing assets that are not canonical brand-kit source files: social platform covers and crop previews, repository showcase artwork, screenshots, short clips' poster images, diagrams, and slide exports. Canonical brand-kit logo files and rules live in [pick-your-ai-brand-kit/logo/](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/logo).

## Reviewer

{REVIEWER_LOGIN} (not yet assigned). One approval from someone other than the author. A recorded licence is needed for every file ([licences](../legal-and-compliance/image-and-music-licences.md)).

## Assets on `main`

| Asset                                                                                                                      | Purpose                                                                                                                            | Source                                                                                                                                                                                                       | Licence                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [bluesky/cover.svg](bluesky/cover.svg), [bluesky/cover.jpg](bluesky/cover.jpg), `bluesky/previews/{360,600}.png`           | Bluesky cover (`1500 × 500`) and avatar/crop clearance previews                                                                    | Created in PR #3; rebranded in PR #18 using unmodified `lockup-horizontal-on-light.svg` from [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/logo) and kit palette | Repository artwork under MIT ([LICENSE](../LICENSE)); embedded Pick Your AI name, mark, and lockup excluded from MIT and governed by [pick-your-ai-brand-kit logo rules](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/logo/README.md#use-of-the-name-and-logo) |
| [linkedin/cover.svg](linkedin/cover.svg), [linkedin/cover.png](linkedin/cover.png), `linkedin/previews/{375,941,1440}.png` | LinkedIn cover (`1512 × 256`) and viewport crop previews                                                                           | Created in PR #5; rebranded in PR #18 using unmodified `lockup-horizontal-on-dark.svg` from [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/logo) and kit palette  | Repository artwork under MIT ([LICENSE](../LICENSE)); embedded Pick Your AI name, mark, and lockup excluded from MIT and governed by [pick-your-ai-brand-kit logo rules](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/logo/README.md#use-of-the-name-and-logo) |
| [icon.png](icon.png)                                                                                                       | Repository showcase icon (`1024 × 1024`) used in `docs/images/banner.png`, `docs/images/card.svg`, and `assets/social-preview.png` | Generated via `codex exec` (`gpt-6.2-astra`) and normalized in PR #25; verbatim prompt, session ID, and SHA-256 recorded in [PROMPTS.md](PROMPTS.md)                                                         | Repository asset under MIT ([LICENSE](../LICENSE)); generated per [pick-your-ai-brand-kit/imagery.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/imagery.md)                                                                                                 |
| [social-preview.png](social-preview.png)                                                                                   | Repository social preview image (`1280 × 640`)                                                                                     | Rendered in PR #25 from [icon.png](icon.png) and `.github/showcase.yml` metadata                                                                                                                             | Repository asset under MIT ([LICENSE](../LICENSE)); embedded brand elements governed by [pick-your-ai-brand-kit logo rules](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/logo/README.md#use-of-the-name-and-logo)                                              |

## Contents

| File                                                 | Purpose                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| [PROMPTS.md](PROMPTS.md)                             | Image provenance, verbatim prompt, and SHA-256 for `assets/icon.png` |
| [screenshots-and-video.md](screenshots-and-video.md) | Guidelines for screenshots and video                                 |
| [large-files-policy.md](large-files-policy.md)       | Size limits and external storage                                     |

## Links

- Request an asset: [asset request form](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=asset-request.yml)
- Brand kit: [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit)
