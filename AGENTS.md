# Rules for agents and automated contributors

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the folder README for the area you change before editing.

## Facts

- Never fabricate. No made-up social handles, follower counts, press coverage, partners, quotes, metrics, prices, dates or testimonials.
- Every fact has a source: a file path or URL in a Pick-Your-AI repository, or an issue or pull request number. If a fact cannot be found, write `not defined yet`, `to define` or a `{PLACEHOLDER}`.
- Colours, fonts and logo facts are read from the source files and cited by path (see [brand-kit/](brand-kit/README.md)). Computed values, such as contrast ratios, are labelled as computed.
- Social channels not confirmed to exist are listed as `not yet created / unknown`.

## Status wording

- Pick Your AI is a **volunteer project that is being set up as a non-profit**. Its legal status is unverified. Never call it a registered non-profit, charity or tax-exempt organization.
- The product is a preview using **synthetic demonstration data**. Never present its prices or results as real or as recommendations.
- Use `est.` for estimates and `measured` for measurements (see [brand-kit/voice-and-tone.md](brand-kit/voice-and-tone.md)).
- Names: product "Pick Your AI", GitHub organization `Pick-Your-AI`, domain `pickyour.ai` (source: `.github` `docs/NAMING.md`).
- No affiliate programmes, paid placements or sponsored claims until the site statement changes. That is an owner decision.

## Data and privacy

- No personal data beyond public GitHub logins. No real journalists, investors or contributors' private details in templates.
- No tracking pixels, link shorteners or third-party analytics without a recorded decision (see [analytics/](analytics/README.md)).
- Never include credentials, recovery codes or account secrets.

## Repository mechanics

- Work on a `contrib/<login>/<topic>` branch (or another branch name if you are a maintainer). Do not push to `main`.
- Do not commit large binaries (see [assets/README.md](assets/README.md)).
- Format Markdown with `npx -y prettier@3 --check "**/*.md"`.
- Do not change the legal, trademark or non-profit wording without an owner decision. Escalation order is in the `.github` AGENTS.md and CONTRIBUTING.md: repository team, repository maintainer, repository lead maintainer, parent teams, then CompleteDotTech.
