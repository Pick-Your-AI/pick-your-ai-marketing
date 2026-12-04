# Approvals flow

This flow covers social posts. Press statements follow [public-relations/spokesperson-and-approvals.md](../public-relations/spokesperson-and-approvals.md).

## Who approves

| Kind of post                                                                              | Drafted by       | Approved by                                                                                      |
| ----------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| Routine (changelog, link to published content, event reminder)                            | Any contributor  | One reviewer from {SOCIAL_REVIEWERS}, not the author                                             |
| New claim about the product, data, prices, partners or benchmarks                         | Any contributor  | One reviewer, plus the owner of the source repository for that claim ({SOURCE_REPO_OWNER_LOGIN}) |
| Anything on legal status, funding, partnerships, endorsements, affiliate or paid material | Any contributor  | Owner decision (see [AGENTS.md](../AGENTS.md) for the escalation order)                          |
| Crisis or correction                                                                      | Whoever finds it | Fast path in [crisis-and-incident-response.md](crisis-and-incident-response.md)                  |

Who sits in {SOCIAL_REVIEWERS} is **not defined yet**; the reviewer group and account owners are to be assigned.

## Steps

1. Open a [social post request](https://github.com/Pick-Your-AI/pick-your-ai-marketing/issues/new?template=social-post-request.yml) or a pull request adding the post to the calendar.
2. The drafter attaches sources for every claim and the asset licences.
3. A reviewer checks the [posting guidelines](posting-guidelines.md) checklist and approves in the issue or pull request.
4. The channel owner (see [channel-inventory](channel-inventory.md)) posts it, or schedules it.
5. The poster records the URL and date in the issue and closes it.

## Rules

- The author never approves their own post.
- Approval covers the exact text and assets. Any change after approval needs re-approval.
- No one posts from a channel they do not own without the owner's agreement.
- Keep the approval record in the issue or pull request, not in private messages.
