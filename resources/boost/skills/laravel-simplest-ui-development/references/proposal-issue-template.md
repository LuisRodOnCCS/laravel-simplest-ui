# Simplest UI Consumer Proposal Template

Use this template when a consumer package or application hits a Simplest UI defect or adapter gap. For maintainer checkouts, copy it to `PROPOSAL-<slug>.md`. For external consumers, use the generated text as the GitHub issue body.

```markdown
# Proposal: <short title>

- **Status:** Proposed — not implemented yet.
- **Date:** <YYYY-MM-DD>
- **Scope:** <component / directive / config / docs>
- **Consumer driver:** <package or application> uses <component> in <context>.

## Problem

<What fails or is missing.>

## Minimal reproduction

<Smallest Blade/Livewire/PHP snippet and steps.>

- Simplest UI: <version>
- Laravel: <version>
- PHP: <version>
- Livewire: <version or n/a>
- Asset mode: <host / package>

## Expected behavior

<What should happen.>

## Actual behavior

<What happens instead.>

## Consumer workaround

<What the consumer applied temporarily, affected files, and the tests that guard it.>

## Recommendation

<Suggested component/API/docs change.>

## Suggested tests

- <Static component test>
- <Dynamic Livewire or browser regression test>

## Cleanup criteria

<What the consumer should remove or simplify once the fix ships.>
```

## Creating the issue for external consumers

Search for duplicates first:

```bash
gh issue list --repo luisrodonccs/laravel-simplest-ui --state all \
  --search "<component> <keywords>" --limit 20
```

After explicit user confirmation and after verifying the body contains no secrets, create the issue:

```bash
gh issue create --repo luisrodonccs/laravel-simplest-ui \
  --title "[Proposal]: <short title>" \
  --body-file /tmp/sui-proposal.md \
  --label proposal
```

If `gh` is unavailable or not authenticated, leave the draft in the consumer project or temp directory and point the user to:

```text
https://github.com/luisrodonccs/laravel-simplest-ui/issues/new?template=consumer-proposal.yml
```

Record the issue URL and the consumer workaround/cleanup checklist in the consumer's workaround inventory (for example, `SUI-WORKAROUNDS.md` in OTBClients).

## Local maintainer checkout

When working inside a local `laravel-simplest-ui` checkout, save the same content as:

```text
PROPOSAL-<slug>.md
```

Do not commit the proposal unless the user explicitly asks. Link the proposal from the consumer workaround inventory.
