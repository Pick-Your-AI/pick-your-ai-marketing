# Large-files policy

This repository stays small so it is quick to clone and review.

## Rules

- **No large binaries in Git**: video, audio, raw design files, large PNG/JPEG sets, fonts, archives, disk images, slide decks with embedded media.
- Proposed limit: keep each committed file under **1 MB** and the whole `assets/` folder small enough to clone quickly. This number is a proposal by this repository's author, not an agreed or measured limit; the owners may change it. For reference, the brand-kit logo files are about 0.4 MB in total (the largest, `banner-light.svg`, is about 100 KB).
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
