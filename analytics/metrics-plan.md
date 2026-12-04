# Metrics plan

Principle: measure the things we need to improve, using the least data possible. **No tracking pixels, third-party analytics scripts, fingerprinting or cross-site tracking without a recorded decision** by the owners that includes a privacy review and an update to the website's privacy notice.

## Current state

Not defined yet: no analytics tooling is recorded in the sources checked (the website's `index.html` has no analytics script; the website's privacy notice promises no third-party request on page load, per `fonts.css`). Do not add any.

## Candidate metrics that need no tracking of individuals

| Metric                                                       | Source                                                                    | Notes                                                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Repository stars, forks, issues, pull requests, contributors | GitHub public data (e.g. API or Insights)                                 | Public data; do not treat stars as quality                                                   |
| Release and changelog activity                               | GitHub                                                                    |                                                                                              |
| Link click counts on a shortener                             | Not used: no link shorteners                                              | Use UTM and server-side, aggregate counts only if the owners decide                          |
| Website visits, aggregate                                    | Server logs on the host, aggregated, IPs not stored beyond what is needed | Hosting is shared hosting (website README); log access and retention not verified; to define |
| Newsletter subscribers and unsubscribes                      | Mailing tool, aggregate                                                   | Only if a newsletter exists; no tracking pixels in emails                                    |
| Survey or feedback responses                                 | Opt-in forms                                                              | Purpose stated; no personal data required                                                    |

Targets for each metric are set by the owners; none are invented here.

## Decision record for any new tracking

Before adding anything: open an issue in this repository with: purpose; data collected; where it is stored; retention; legal basis; whether consent is needed; effect on the privacy notice; who approved. Without that record, do not add it.

## Reporting

- Report counts with date ranges and sources.
- Label each as `measured` (from a stated source) or `est.` (modelled).
- Do not report vanity metrics without context.
