# Laravel Simplest Ui

This repository is a Laravel package. Keep the package focused, idiomatic, and easy for Laravel developers to install, test, and maintain.

## Package Conventions

- Use Laravel-native package APIs and the existing service provider shape before adding abstractions.
- Keep package names, namespaces, Composer metadata, publish tags, documentation, and examples aligned with `luisrodonccs/laravel-simplest-ui`.
- Add only the files and dependencies needed for the package behavior being implemented.
- Prefer explicit Laravel package code over helper abstractions unless the extension point is real.
- Keep tests focused on observable package behavior through public APIs, service provider wiring, commands, routes, published resources, and documentation promises.

## Quick Commands

- Full validation: `composer test`
- Formatting check: `composer lint:check`
- Static analysis: `composer analyse`
- Pest tests: `composer test:unit`
- Workbench build: `composer build`
- Workbench server: `composer serve`
- Browser regression suite: `npm run test:browser`

## Upstream incidents

- Classify a mismatch before recording it: adapter defect, Simplest UI core
  defect, or consumer composition. Reproduce a suspected core defect with the
  published package and raw `sui-*` markup, without this package, and state the
  asset owner and versions.
- Never patch a core defect here and never compensate for it silently in a
  wrapper. Document the workaround if one exists.
- Register each confirmed core defect in `audits/UPSTREAM-ISSUES.md`; that file
  is the only index. Continue the `SUI-AUDIT-NNN` sequence instead of opening a
  second document. The next free identifier is `SUI-AUDIT-022`.
- An audit directory exists only while its finding is open (`audits/<id>-<slug>/`).
  When the fix is pinned, convert the reproduction into a test under
  `tests/browser/` and delete the directory and its README, keeping only the
  registry row. See `audits/README.md`.
- Each entry states status, affected versions and engines, a minimal
  reproduction or committed test, expected versus observed behavior, consumer
  impact, workaround and the upstream ask.
- Cite the ID from the roadmap, component docs and test exclusions; do not
  restate the diagnosis there. Update the entry when a release changes the
  behavior, and keep `needs-recheck` rows honest rather than assuming a fix.
- A test that excludes an engine or scenario must name the ID and the reason.
- Reproduce against the pinned version before filing upstream; unverified prose
  is not an issue report.
- Keep `ROADMAP.md` current and future only. Historical narrative belongs to
  `CHANGELOG.md` and the git history; do not append status reports to the
  roadmap.
- Register the decision and action plan in `ROADMAP.md` before implementing, and
  keep the work traceable to it (see the `package-roadmap-sync` skill).

## Local Skills

- `package-scaffold`: use when adding package capabilities or wiring them through the service provider, including commands, migrations, routes, config, views, translations, assets, middleware, publish tags, workbench files, and console-only behavior.
- `package-testing`: use when adding or changing package tests with Pest 4/5 and Orchestra Testbench.
- `package-release`: use when preparing changelog, release notes, tags, or GitHub release workflow changes.
- `package-compatibility`: use when reviewing code, dependencies, or CI against the PHP and Laravel support matrix.
- `package-generate-skill`: use when updating the bundled Boost skill from the package implementation, README, and examples.
- `package-upstream-incidents`: use when classifying a rendered mismatch, reproducing a suspected core defect, or registering, updating and filing entries in `audits/UPSTREAM-ISSUES.md`.
- `package-roadmap-sync`: use before implementing, planning or reviewing work to register the decision and action plan in `ROADMAP.md`, keep execution traceable to it, and keep the roadmap current-and-future only.
