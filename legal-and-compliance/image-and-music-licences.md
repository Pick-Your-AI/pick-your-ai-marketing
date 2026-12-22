# Image and music licences

## Rule

Every image, icon, font, photo, video clip, sound and piece of music in published marketing has a recorded licence, source and attribution text. If we cannot show the licence, we do not use it.

## What is known

- Canonical logo files live in [pick-your-ai-brand-kit/logo/](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/logo). The kit's MIT licence covers its code, documentation, and design tokens, while **the Pick Your AI name, the mark, and the lockups are excluded from MIT** and governed by the kit's [logo usage rules](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/logo/README.md#use-of-the-name-and-logo) and [decision 0002](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0002-logo-and-name.md).
- Social covers and showcase artwork stored in this repository (`assets/bluesky/*`, `assets/linkedin/*`, `assets/icon.png`, `assets/social-preview.png`) are inventoried with their sources, provenance, and licences in [assets/README.md](../assets/README.md) and [assets/PROMPTS.md](../assets/PROMPTS.md).
- The website fonts (Space Grotesk, DM Sans, IBM Plex Mono) are under the SIL Open Font License 1.1 (`pick-your-ai-website` `src/styles/fonts.css`, header comment).
- The website's image provenance is in `docs/ASSETS.md` in the website repository.
- Music: none is used or licensed. Not defined yet.
- Third-party data: attribute exactly as each licence requires (for example CC BY data in the outreach plan, PR #539).

## Register

Keep a table for each campaign or asset set:

| Asset path   | Type                         | Creator   | Source URL | Licence (exact name and version) | Attribution text | Commercial use allowed? | Date checked | Checked by |
| ------------ | ---------------------------- | --------- | ---------- | -------------------------------- | ---------------- | ----------------------- | ------------ | ---------- |
| {ASSET_PATH} | image / audio / font / video | {CREATOR} | {URL}      | {LICENCE}                        | {ATTRIBUTION}    | yes / no / unknown      | {DATE}       | {LOGIN}    |

## Rules

- Prefer assets we make ourselves, with the creator's agreement.
- Music: prefer something we can credit under a licence that allows our use; avoid anything marked non-commercial if the project may later raise funds. Do not use commercial tracks without a licence. Check that platform "free to use" music is licensed for our channels.
- No AI-generated assets without recording the tool, model, date and prompt, as the `.github` assets do (`assets/PROMPTS.md`).
- No real person's likeness or voice without written consent ([assets policy](../assets/screenshots-and-video.md)).
- If a licence is unknown, treat it as all rights reserved.
