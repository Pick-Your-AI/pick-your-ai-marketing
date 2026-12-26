# OG and social card specifications

## Current card (read from the file)

| Property               | Value                                                                                                                                                    | Source                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| File                   | `public/og-card.jpg`                                                                                                                                     | `pick-your-ai-website`                         |
| Public URL             | https://pickyour.ai/og-card.jpg                                                                                                                          | `index.html` `og:image`                        |
| Dimensions             | 1200 × 630 px (about 1.91:1)                                                                                                                             | read from the file's JPEG header on 2026-12-03 |
| Format                 | JPEG, baseline, 8-bit, 3 components                                                                                                                      | same                                           |
| Alt text               | "Seven stacked layers of modular components on a teal background"                                                                                        | `index.html` `og:image:alt`                    |
| Card type              | `summary_large_image`                                                                                                                                    | `index.html` `twitter:card`                    |
| Open Graph title       | `"PickYour.AI — Build a compatible AI stack"` (legacy site value; update to `"Pick Your AI — ..."` per `pick-your-ai-website#394` and kit decision 0002) | `index.html`                                   |
| Open Graph description | "Pick compatible AI components across seven layers and see what is selected, missing, incompatible or unknown. Preview with synthetic data."             | `index.html`                                   |
| `og:type`, `og:url`    | `website`, `https://pickyour.ai/`                                                                                                                        | `index.html`                                   |

No `twitter:site`, `twitter:creator` or `twitter:image` tags are set in `index.html` (the page sets only `twitter:card`), and no handles exist (see [channel inventory](../social-media/channel-inventory.md)).

## Specification for new cards

- Use 1200 × 630 px to match the current card. Other platform sizes (square, vertical video, YouTube thumbnails): **to define** from each platform's current documentation; none are recorded here.
- Keep key text and the logo inside a safe area; the safe-area margin is **to define**.
- Colours, logo, and typefaces from [pick-your-ai-brand-kit](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit) ([decision 0001 palette](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0001-palette.md), [decision 0002 logo and name](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/decisions/0002-logo-and-name.md)). Write **Pick Your AI** (not "PickYour.AI" or "PickYourAI") and use contrast pairs that pass WCAG 2.2 AA per [colours.md](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/colours.md).
- Alt text on every placement.
- If the card shows product output, state that it is synthetic demonstration data.
- File size target: not defined yet. Follow the [large-files policy](../assets/large-files-policy.md).
- Source files (editable) go with the card, and the licence of every element is recorded.
