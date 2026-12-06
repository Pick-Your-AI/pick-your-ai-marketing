# Contributing to Pick Your AI: Marketing

The organization-wide rules live in [Pick-Your-AI/.github CONTRIBUTING.md](https://github.com/Pick-Your-AI/.github/blob/main/CONTRIBUTING.md). This page adds what is specific to this repository.

## Workflow

```sh
gh auth login
git clone git@github.com:Pick-Your-AI/pick-your-ai-marketing.git
cd pick-your-ai-marketing
git switch -c contrib/<your-login>/<topic> origin/main
# edit, then commit
git push -u origin HEAD
gh pr create --base main
```

- Push only to branches that start with `contrib/` (organization rule). If you are not an early contributor, fork and open the pull request from your fork.
- Every pull request into `main` needs one approval from someone other than the author. If anyone pushes after the approval, someone other than the pusher approves again.
- Only maintainers and organization admins merge.

## What a good change looks like

- **Sourced.** Each fact names its source (a file path in a Pick-Your-AI repository, a URL, or an issue number). Facts you cannot source are written as `{PLACEHOLDER}` or "not defined yet".
- **Honest about status.** Pick Your AI is a volunteer project that is being set up as a non-profit. Its legal status is unverified. Never write "registered non-profit", "charity" or "501(c)(3)" (see [legal-and-compliance](legal-and-compliance/README.md)).
- **Honest about the product.** The product is a preview that uses synthetic demonstration data. Do not describe its prices, components or results as real.
- **No personal data** beyond public GitHub logins. No private email addresses, phone numbers, real names of journalists or contributors' private details.
- **Small files.** No large binaries (see [assets/README.md](assets/README.md)).
- **Clear placeholders.** Use `{UPPER_SNAKE_CASE}` for values someone must fill in.

## Checks

Run Prettier on Markdown before opening a pull request:

```sh
npx -y prettier@3 --check "**/*.md"
```

Fix formatting with `--write` instead of `--check`.

## Who reviews what

Each folder README names its review expectations. Changes to [legal-and-compliance/](legal-and-compliance/README.md), to the non-profit wording, or to anything that starts an affiliate or paid programme are owner decisions; follow the escalation order in the [.github AGENTS.md](https://github.com/Pick-Your-AI/.github/blob/main/AGENTS.md).

## Conduct and security

Everyone follows the [Code of Conduct](https://github.com/Pick-Your-AI/.github/blob/main/CODE_OF_CONDUCT.md). Never post credentials, account passwords, recovery codes or personal data in issues, pull requests or files.
