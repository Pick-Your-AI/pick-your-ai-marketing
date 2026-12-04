# Analytics

## What belongs here

How we measure whether marketing works without tracking individuals: the metrics plan and the link-tagging convention. Implementation of any measurement on the website belongs in [pick-your-ai-website](https://github.com/Pick-Your-AI/pick-your-ai-website).

## Reviewer

{REVIEWER_LOGIN} (not yet assigned). One approval from someone other than the author. Adding any tracking technology is an owner decision.

## Contents

| File                                   | Purpose                         |
| -------------------------------------- | ------------------------------- |
| [metrics-plan.md](metrics-plan.md)     | Privacy-respecting metrics plan |
| [utm-convention.md](utm-convention.md) | UTM naming convention           |

## Context

The website's fonts are self-hosted so that loading a page makes no third-party request, which is what its privacy notice promises (`pick-your-ai-website` `src/styles/fonts.css`, header comment). Analytics must not break that promise.
