# UTM convention

For links we share on channels we control. Add UTM parameters only to links to pages we run (`pickyour.ai`). Never add them to links to other people's sites, and never to links inside the product. UTM parameters are not personal data, but do not add per-person identifiers.

| Parameter      | Rule                                                        | Example                                                                                                                    |
| -------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `utm_source`   | The platform, lowercase                                     | `x`, `linkedin`, `bluesky`, `mastodon`, `youtube`, `reddit`, `discord`, `hackernews`, `producthunt`, `newsletter`, `event` |
| `utm_medium`   | The kind of placement, lowercase                            | `social`, `email`, `video`, `referral`, `talk`                                                                             |
| `utm_campaign` | The campaign slug from `campaigns/`, lowercase with hyphens | `voice-builder-demo-launch`                                                                                                |
| `utm_content`  | Optional: the post or variant, lowercase with hyphens       | `launch-post-1`                                                                                                            |
| `utm_term`     | Not used                                                    |                                                                                                                            |

Rules:

- Lowercase only; hyphens, no spaces.
- One campaign slug per campaign; keep a register in the campaign file.
- No UTM in plain-text outreach emails (the outreach plan uses one plain link to the GitHub org).
- Example format only, not a real link: `https://pickyour.ai/?utm_source={SOURCE}&utm_medium={MEDIUM}&utm_campaign={CAMPAIGN}`
- Whether the website reads UTM parameters is **not defined yet**; adding that is an analytics decision (see [metrics plan](metrics-plan.md)).
