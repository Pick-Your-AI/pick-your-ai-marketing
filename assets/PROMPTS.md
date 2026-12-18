# Image Provenance — `Pick-Your-AI/pick-your-ai-marketing`

Recorded per [`pick-your-ai-brand-kit/imagery.md`](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/blob/main/imagery.md) and `github-showcase-skill` Option A icon workflow.

## `assets/icon.png`

- **Used in:** `docs/images/banner.png`, `docs/images/card.svg`, `assets/social-preview.png` (and repository showcase surfaces)
- **Date (UTC):** `2026-12-18T02:06:53Z`
- **Tool:** `codex exec` (`codex-cli 0.178.0`)
- **Model:** `gpt-6.2-astra` (as reported in Codex session rollout)
- **Seed:** `not supported`
- **Requested:** 1 image per invocation × 4 serial candidate slots (round 1)
- **Selected candidate:** `r1-slot-1` — session `01a286e0-a8ea-7573-b9ec-1715418a63ca`, source `$CODEX_HOME/generated_images/01a286e0-a8ea-7573-b9ec-1715418a63ca/exec-47628d3c-8a2c-4e13-bcda-ff093d8292e1.png`
- **Selection rationale:** First QA survivor with bold, clean megaphone silhouette, three balanced broadcast arcs, and clearly legible amber spark dot on the axis at 48 px (slots 2–4 also survived after slot 1).
- **Post-processing:** `showcase.py 1.0.0` (`ct-std-v1`) `content icon normalize --ground auto --strict --min-contrast 4.5 --ocr` (flat `#F0FDFA` background removed to transparent 1024 × 1024 RGBA, normalized inks `#0F766E` / `#B45309`, strict contrast and OCR verified)
- **Output SHA-256:** `d485974308574b1ee1aec352e5a62d275b6fac53640ff4797b679f5d99a568e2`
- **Output size:** `144592 B` (141.2 KB)
- **Alt text:** Illustration: flat geometric teal megaphone emitting three concentric broadcast arcs with a single amber spark dot beyond the outermost arc.
- **Raw candidates storage:** Local operator scratch workspace outside git (never committed)

### Candidate Evaluation (Round 1)

| Slot | Codex session ID | Source (`$CODEX_HOME`-relative) | Outcome |
| --- | --- | --- | --- |
| r1-slot-1 | `01a286e0-a8ea-7573-b9ec-1715418a63ca` | `$CODEX_HOME/generated_images/01a286e0-a8ea-7573-b9ec-1715418a63ca/exec-47628d3c-8a2c-4e13-bcda-ff093d8292e1.png` | **Selected** (`qa=warn`, `144592 B` normalized) |
| r1-slot-2 | `01a286e1-18fc-7483-bbc6-c9668c0373e0` | `$CODEX_HOME/generated_images/01a286e1-18fc-7483-bbc6-c9668c0373e0/exec-34944290-b8d3-42d7-a232-7578e71a664b.png` | Not selected (`qa=warn`, superseded by slot 1) |
| r1-slot-3 | `01a286e1-807b-75b1-9da2-f0cf752c2fe3` | `$CODEX_HOME/generated_images/01a286e1-807b-75b1-9da2-f0cf752c2fe3/exec-89d04ae3-22df-45c3-af5f-ecc6bdbb0726.png` | Not selected (`qa=warn`, superseded by slot 1) |
| r1-slot-4 | `01a286e1-dd1f-73f3-b366-58b44ae82697` | `$CODEX_HOME/generated_images/01a286e1-dd1f-73f3-b366-58b44ae82697/exec-b958cc75-e27c-49ee-b9e6-29e39140ae86.png` | Not selected (`qa=warn`, superseded by slot 1) |

### Verbatim Prompt

```text
NEON NIGHT REPO ICON · Pick-Your-AI/pick-your-ai-marketing

Create one square 1024 × 1024 px image of a single repository glyph.
Use a simple geometric silhouette with a luminous outline and one accent spark.
Fill the entire background with one perfectly flat #F0FDFA colour: no vignette, texture, gradient, shadow or glow in the background. Keep the glyph inside the central 688 × 688 px square.
Size class DIAGONAL: the mass runs corner to corner inside a 656 × 656 px box.

GLYPH: Megaphone with three broadcast arcs. A simple megaphone drawn as a truncated cone with a short rectangular handle beneath its narrow end, its wide mouth opening toward the upper right. In front of the mouth, three concentric thin arcs widen outward. Every shape is a thin continuous outline with no writing. Flat geometric shapes, even stroke weight, nothing else.
SPARK PLACEMENT: One small filled round dot just beyond the outermost arc, in line with the megaphone's axis.
PALETTE: outline #0F766E, glow #14B8A6; one spark in #B45309.
The spark is the only filled shape and the only element in #B45309; keep the
glyph outline in #0F766E so the spark remains distinct at small sizes.

No text, letters, numbers, words, logos, brand marks, human figures or third-party IP.

Produce one image.
The lock pass renders assets/icon.png as a flat glyph in the family's light-surface
inks, without a tile or glow. Do not render the repository name in the image.
```
