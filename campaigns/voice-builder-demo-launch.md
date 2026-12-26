# Campaign skeleton: voice-builder demo launch

No dates, targets or partner names are decided; everything not sourced is a placeholder.

| Field         | Value                     |
| ------------- | ------------------------- |
| Campaign name | Voice-builder demo launch |
| Owner         | {LOGIN} (not assigned)    |
| Approver      | {LOGIN} (not assigned)    |
| Status        | skeleton                  |
| Launch date   | not decided               |

## What the demo is (sourced)

"A local, voice-driven AI build picker. Say what you need and it compares the ways to run it: apps, APIs, hosted models, rented GPUs and local hardware, with speed, memory and running-cost estimates." Source: [pick-your-ai-voice-builder README](https://github.com/Pick-Your-AI/pick-your-ai-voice-builder/blob/main/README.md). Status at 2026-12-03 per that README: the prototype lives in pick-your-ai-website#365 (`demo/voice-builder`) and will move to the voice-builder repository. A catalog import is in progress ([pick-your-ai-voice-builder PR #2](https://github.com/Pick-Your-AI/pick-your-ai-voice-builder/pull/2), open). Costs shown are estimates (`est.`), not measurements, unless the data says otherwise.

## 1. Goals

| Goal                                 | Measure                                                                  | Target                |
| ------------------------------------ | ------------------------------------------------------------------------ | --------------------- |
| People understand what the demo does | {MEASURE}                                                                | {TARGET_SET_BY_OWNER} |
| People try it or give feedback       | Issues or discussions opened (public counts only)                        | {TARGET_SET_BY_OWNER} |
| Contributors find a way in           | Contribution-guide visits or first contributions, via public GitHub data | {TARGET_SET_BY_OWNER} |

## 2. Audiences

| Audience                                                          | Message                                                             | Channels                                                                |
| ----------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| People choosing how to run an AI workload (hobbyists, developers) | Compare options by speed, memory and cost estimates, with sources   | {CHANNELS}                                                              |
| Open-source and AI builder communities                            | A volunteer project; here is what works, what does not, how to help | {CHANNELS}                                                              |
| Possible data providers                                           | We show data with source and date, and ask permission first         | See [partnerships-and-outreach](../partnerships-and-outreach/README.md) |
| Press                                                             | Fact sheet and demo access                                          | See [press kit](../public-relations/press-kit/README.md)                |

## 3. Key messages

1. {KEY_MESSAGE}. Must keep: "demo", "estimates", and the preview and synthetic-data qualification wherever the data is not real.
2. {SUPPORT_1_WITH_SOURCE}
3. {SUPPORT_2_WITH_SOURCE}

## 4. Channels

| Channel                             | Content             | Status                                                                                                   |
| ----------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| Website / blog                      | {ANNOUNCEMENT_POST} | not planned                                                                                              |
| X / Twitter, LinkedIn, Bluesky      | {SHORT_POSTS}       | accounts linked on org profile; post drafts require approval ([approvals](../social-media/approvals.md)) |
| YouTube                             | {DEMO_VIDEO}        | account linked on org profile; video and post require approval                                           |
| Reddit                              | {SUBMISSION}        | subreddit linked on org profile (`r/PickYourAI`); read subreddit rules                                   |
| Mastodon, Hacker News, Product Hunt | {SUBMISSION}        | unverified in [channel inventory](../social-media/channel-inventory.md); read each community's rules     |
| Events                              | {TALK}              | see [community-and-events](../community-and-events/README.md)                                            |

## 5. Assets needed

| Asset                   | Spec                                                                      | Notes                                                                                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Demo video or recording | {SPEC}                                                                    | No real person's voice without written consent. The demo is voice-driven, so use a project member's consented voice or a synthetic one with disclosure. See [assets](../assets/screenshots-and-video.md). |
| Screenshots             | {SPEC}                                                                    | Caption with the demo status; see [screenshots policy](../public-relations/press-kit/README.md)                                                                                                           |
| Social card             | 1200×630 per [specs](../website-and-seo/social-card-specs.md)             | {OWNER}                                                                                                                                                                                                   |
| Demo script             | See [demo-day script pointer](../community-and-events/demo-day-script.md) | Location not found yet                                                                                                                                                                                    |
| Short written explainer | {LINK}                                                                    | {OWNER}                                                                                                                                                                                                   |
| Music, if any           | {LICENCE}                                                                 | See [licences](../legal-and-compliance/image-and-music-licences.md)                                                                                                                                       |

## 6. Checklist

- [ ] The demo is available at a public URL ({DEMO_URL}) and its status is stated truthfully
- [ ] The prototype has moved to the voice-builder repository, or the README says where it lives
- [ ] Data used in the demo has a recorded licence and attribution ([PR #539 outreach](../partnerships-and-outreach/README.md))
- [ ] Estimates are labelled `est.`, measurements `measured`
- [ ] Demo script approved and rehearsed
- [ ] Voice and recordings: consents recorded
- [ ] Accounts created and owners/2FA recorded, or channels dropped
- [ ] Posts drafted and approved ([approvals](../social-media/approvals.md))
- [ ] UTM links ready ([convention](../analytics/utm-convention.md))
- [ ] Press kit current; contact is {PRESS_CONTACT} and the [press inquiry form](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=press-inquiry.yml)
- [ ] Moderation and DM coverage for launch day agreed
- [x] Mail authentication (SPF, DKIM, and DMARC) verified on 2026-12-05 (`pick-your-ai-research` #539; re-check if the mail host changes)
- [ ] Review after launch scheduled by the owner (date {DATE})
