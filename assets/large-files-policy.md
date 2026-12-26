# Large-files policy

This repository stays small so it is quick to clone and review.

## Rules

- **No large binaries in Git**: video, audio, raw design files, large PNG/JPEG sets, fonts, archives, disk images, slide decks with embedded media.
- Proposed limit: keep each committed file under **1 MB** and the whole `assets/` folder small enough to clone quickly. This number is a proposal by this repository's author, not an agreed or measured limit; the owners may change it. For reference, the canonical logo files in [pick-your-ai-brand-kit/logo/](https://github.com/Pick-Your-AI/pick-your-ai-brand-kit/tree/main/logo) are small SVG/PNG files, and the repository social covers under `assets/bluesky/` and `assets/linkedin/` are well under 1 MB each.
- Prefer SVG for logos and diagrams, and compressed WebP/PNG for screenshots.
- Do not use Git LFS or history rewrites without an owner decision.
- Never commit secrets, private files or recordings with personal data.

## External storage

Where large files live is **not defined yet**. Candidates: a GitHub Release asset on this repository, or storage chosen by the owners. Until then, keep large files off the repository and link to the location from the relevant issue, with the licence and access rules. When storage is chosen, update this file and record:

| Item   | Location | Access           | Licence   | Owner   | Checksum |
| ------ | -------- | ---------------- | --------- | ------- | -------- |
| {ITEM} | {URL}    | {WHO_CAN_ACCESS} | {LICENCE} | {LOGIN} | {SHA256} |

## Accidentally committed a large file?

Tell a maintainer before pushing further; history rewrites are a maintainer and owner decision.
