# Crisis and incident response

A crisis is anything public that could mislead people, harm someone, or damage trust: a wrong claim, a data or price error, a compromised account, an offensive post, a harassment wave, a security report, a legal threat.

## First hour

1. **Stop.** Pause scheduled posts. Do not reply emotionally or delete evidence.
2. **Tell the incident lead** ({INCIDENT_LEAD_LOGIN}, not yet assigned) and the channel owner. If neither is reachable, escalate in the order in [AGENTS.md](../AGENTS.md).
3. **Record the facts**: what happened, where, when it was noticed (use real times from screenshots and logs), who is affected. Do not guess.
4. **Contain.** Compromised account: change the password and revoke sessions using the 2FA owner's factor (see [channel-inventory](channel-inventory.md)). Wrong post: edit or delete only if the platform allows and after saving a copy.

## Decide the response

| Situation                                           | Response                                                                                                                                             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| We posted something wrong                           | Correct publicly, plainly, where the mistake appeared. Say what was wrong, what is right, and the source.                                            |
| A third party's claim about us is wrong             | Reply once with the fact and source; do not argue.                                                                                                   |
| Security issue or vulnerability report              | Do not discuss details in public. Point to the affected repository's security policy; the research repository's policy is at its `SECURITY.md`.      |
| Legal threat, trademark claim, or privacy complaint | Do not reply publicly. Escalate to owners ([legal-and-compliance](../legal-and-compliance/README.md)).                                               |
| Harassment                                          | Follow the [Code of Conduct](https://github.com/Pick-Your-AI/.github/blob/main/CODE_OF_CONDUCT.md); mute, block or report as needed; do not amplify. |
| Press attention                                     | Route to [inbound press handling](../public-relations/inbound-press-handling.md).                                                                    |

## After

- Write a short, blameless note (issue in this repository, no personal data): timeline, cause, what changed. Keep it factual.
- Update the guidelines if a rule would have prevented it.

Response time targets and on-call coverage are **not defined yet**: a volunteer project cannot promise them without agreed staffing.
