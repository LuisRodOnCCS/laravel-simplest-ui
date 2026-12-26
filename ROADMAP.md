# ROADMAP — Laravel Simplest UI

Status: the package pins `@luisrodonccs/simplest-ui` **0.4.1**, and the local
implementation is validated: source suite, committed distribution build, an
installed distribution artifact, the Livewire compatibility lanes, the workbench
and an independent Laravel sandbox in host mode. Open work is tracked below.

This file describes current and future work only. Release history lives in
[`CHANGELOG.md`](CHANGELOG.md), migrations in [`UPGRADING.md`](UPGRADING.md),
defects in [`audits/UPSTREAM-ISSUES.md`](audits/UPSTREAM-ISSUES.md), and the
pre-0.4.0 audit narrative in the upstream `simplest-ui/audits/0.3.0/` and the
git history.

## Where things live

| Concern | Location |
| --- | --- |
| Usage, components, asset modes, Livewire matrix, limitations | `README.md` |
| Release history | `CHANGELOG.md` |
| Upgrade notes | `UPGRADING.md` |
| Defect registry and audit policy | `audits/` |
| Executable evidence | `tests/Feature`, `tests/Unit`, `tests/browser`, `tests/Fixtures/Livewire` |
| Agent rules | `AGENTS.md` (source), `CLAUDE.md` (pointer) |

## Verified state

| Area | Verified |
| --- | --- |
| Core | 0.4.1 pinned in `package.json`, `package-lock.json` and `public/build/sui.version` |
| PHP | 8.4.27 (constraint `^8.3`) |
| Laravel / Testbench | 12.74.0 / 10.12.0 and 13.44.1 / 11.3.0 |
| Livewire | 3.8.12 and 4.4.10, both asset modes, three engines |
| Browsers | Playwright 1.65.1: Chromium 159, Firefox 159, WebKit 27.2 |
| Mobile app shell | 375×800 bar-only and bar-plus-sidebar rows stay content-sized in three engines (`tests/browser/app-shell-mobile.test.js`; closes `SUI-AUDIT-022`) |
| Boolean attributes | Value semantics audited across the component catalog (`tests/Feature/Components/BooleanAttributesTest.php`; D27) |
| Account links | Session-aware GET/POST entries, guards and visibility covered (`tests/Feature/Components/AccountLinksTest.php`; D28) |
| Livewire guidance | Workbench single-overlay flow and Livewire fixture tabs/overlay probes pass in three engines (`tests/browser/overlay-flow.test.js`, `tests/Fixtures/Livewire/guidance.mjs`; D29/D30) |
| Livewire root-state probe | Frame sampler seeded before navigation and waits for post-navigation frames (`tests/Fixtures/Livewire/browser.mjs`) |
| Distribution | `git archive` export installed through a Composer `artifact` repository |
| Host application | Laravel 13.44.1 sandbox in host mode, published 0.4.0 core |
| Host embedding | `otbclients::clients` inside the sandbox in host and package modes: one `<main>`, host or published assets, Livewire client selector |
| Published upgrade | `0.0.9` → `0.1.1`: `outdated` before republishing, `current` after, old hashed files kept |
| Scaffold | No placeholder view, route, migration or command; asserted in `tests/Feature/ServiceProviderTest.php` |
| Livewire matrix recipe | Adapter fixture lane Laravel 13.46 / Livewire 3.8.12 in package mode passed phpunit, `browser.mjs`, `lifecycle.mjs` and `tabs.mjs` on Chromium, Firefox and WebKit; `otbclients` passed `composer test` on Livewire 3.8.14 and 4.4.12 |

Current counts, static analysis and formatting come from `composer test`, and the
browser contract from `npm run test:browser`. Do not restate those numbers here.

## Open work

### 0. Package surface expansion — delivered

The first slice of the package surface is committed. Decisions: D15
(translations), D16 (theme), D17 (account links).

Delivered:

1. `lang/{en,es}/components.php`; every package-owned default resolves through
   `laravel-simplest-ui::components.*`, including standalone components.
2. `@suiTheme`, `resources/js/theme.js`, `x-sui::theme-toggle` (a System / Light
   / Dark control on `sui-tabs`) and the layout's `theme-toggle` option.
3. `x-sui::account-links`, the `account.links` config and the layout's
   `account-links` option.
4. README, README-sui, config comments, CHANGELOG, UPGRADING and the Boost skill.
5. Workbench demo: named `login`/`register` routes, `account.links` config and
   `account-links` on the demo layout, so the component can be inspected in the
   repository without a sandbox, plus a browser check.
6. Workbench entry points: `/` renders a minimal consumer-style layout preview
   and the component demo moves to `/demo`, so the shared layout can be reviewed
   without the catalog.
7. Workbench locale comes from `SUI_WORKBENCH_LOCALE` instead of a hardcoded
   `app()->setLocale()`, so the demo can be inspected in Spanish without
   committing that choice.
8. `x-sui::layout` and `x-sui::app-shell` render `ui-app-shell__bar` by default
   with the brand, and the header shows the page title. The sidebar and header no
   longer repeat the brand; consumers disable the bar with `show-bar="false"`,
   which restores the previous composition. Decision: D18.
9. Package identity: the Simplest UI logo ships as internal partials
   (`brand-logo`, `brand-mark`) with a theme-safe SVG (`currentColor` wordmark,
   token-driven gradient), and `x-sui::brand` gives consumers a standard brand
   link with `src`, `label`, `mark` or slot. Decision: D19.
10. Footer: `x-sui::footer` renders a padded `ui-app-shell__footer` with a
   `ui-grid ui-grid--auto` for the consumer's blocks; the layout wraps its
   `footer` slot with it, the auth variant uses `:bordered="false"`, and the
   styles live in a package CSS file imported by both entries. Decision: D20.
11. Notifications: `x-sui::alert` stays contextual and in-flow, `x-sui::toast`
   covers transient action feedback, and the shell gains an opt-in `alerts` slot
   rendered at the top of the main content for application-wide banners, with
   the alerts region reusing `ui-grid ui-grid--auto` so each alert is a cell.
   Decision: D21.
12. Alert region controls: the `alerts` region gains a persisted collapse toggle
    (right-aligned ghost control above the grid), stored in
    `localStorage['sui-alerts']`, applied before first paint and re-synced on
    `livewire:navigated` and after Livewire morphs; `alerts-collapsible="false"`
    opts out for mandatory banners. Decision: D22.

### 1. Scaffold review — delivered

The placeholder migration, route, translation stub, view and command are gone,
and the provider no longer wires them. The tests assert that none of those
resources or the retired Artisan command are registered, the README documents
that the package ships no migrations or commands, and the distribution artifact
was re-validated without them.

### 2. Consumer validation

- The intermediate-package contract is validated with `otbclients::clients` inside
  the sandbox in host and package modes: the host owns the document and assets,
  the package renders `x-sui::app-shell`, and there is one `<main>` and one asset
  load.
- The published upgrade is validated from `0.0.9` to `0.1.1` in the sandbox:
  `publishedStatus()` is `outdated` before republishing and `current` after, the
  rendered HTML switches to the new hashed files, and the old files stay on disk.
- The Livewire matrix is split by ownership: the adapter runs its fixture lanes
  in `.github/workflows/livewire.yml` and publishes the reusable
  `.github/workflows/livewire-matrix.yml`; consumers call it with their own test
  command. The lane recipe, embedding checklist and Pest/Playwright templates
  live in the Boost skill (`references/testing.md`) and the README.
  `otbclients` is the first consumer caller.
- Phase 7: integrate `R:\Laragon\www\laravel-folios` — require the package, audit
  its CSS/build/layout, adopt `x-sui::*` where useful, keep `ui.layout` as the
  host override, reconcile `ui.assets.*` with `assets.mode`, preserve navigation,
  and reduce its asset tests to “the layout renders and honours the mode”.

### 3. Extend overlay regression coverage

`tests/browser/overlay-transformed-ancestor.test.js` covers `transform`. Add
`filter`, `perspective`, `will-change` and `contain: paint`, which create the
same containing block per spec, plus a case for the hover transition that
originally triggered the report. Keep the Vite dependency scan bounded to the
fixture: scanning the repository root follows the fixture vendor junction and
stalls on Windows.

### 4. Document the human and CI limits

Add a short README section: automated Axe checks are not a screen-reader test; no
manual assistive-technology pass has been recorded; evidence was gathered on
Windows; the remote CI job has not run.

### 5. Release gates

- Create the remote repository, push, and run the assets rebuild check in CI.
- Exercise `.github/workflows/livewire.yml` and the reusable matrix on the remote;
  consumers reference `@main` until the first tag exists, then pin `@v0.1.0`.
- Validate a clean checkout of a committed revision, not only the working tree.
- Decide the first tag once the placeholders are gone and the gates above pass.

### 6. Proposal queue

The remaining consumer proposal is on hold pending design decisions:

1. **Per-package assets** — on hold pending decisions A1–A8 and a review of
   D4/D10; see `PROPOSAL-package-assets.md`.

## Decisions still binding

| # | Decision | Why |
| --- | --- | --- |
| D1 | `x-sui::*` via `Blade::anonymousComponentPath($path, 'sui')` | Owned prefix, no collisions, no legacy alias |
| D2 | `x-sui::layout` (document) + `x-sui::app-shell` (body) + `layouts.app` for `@extends` | Host page, embed, and section-based consumers |
| D3 | Props, slots and defaults documented in `README.md` | One source for the public API |
| D4 | `host` assets by default, `package` optional, never both | The integrator owns the single asset load |
| D5 | Published components override by file under `views/vendor/laravel-simplest-ui/components` | Override without renaming |
| D6 | Idempotent `sui` registration | Host plus intermediate package boot twice |
| D7 | Public API: `componentsPath()`, `layout()`, `assetMode()`, `bundledVersion()`, `Assets::publishedStatus()` | No hardcoded paths; explicit drift diagnosis |
| D8 | PHP `^8.3`, Laravel 12/13, pre-1.0 consumers pin `^0.x` | Confirmed support surface |
| D9 | The workbench demo is the only demo | No duplicated example views |
| D10 | Intermediate packages never load or republish Simplest UI assets | One load per document |
| D11 | 0.4.0 overlays live in the top layer; closing is asynchronous | Wait for `sui-close`, not `updateComplete` |
| D12 | Blade is the API; Livewire is optional and consumer-owned | No component variant, preset or install mode |
| D13 | An audit exists only while its finding is open | Convert to a test and delete the directory on fix |
| D14 | No installer command; a read-only diagnostic is deferred | Never modify consumer files |
| D15 | Translations cover every package-owned string, not only the layout | Standalone components must be translatable; one file per locale |
| D16 | Theme preference is client-owned but initialized before paint | `localStorage` → system → config; the control is a System/Light/Dark `sui-tabs` group and the inline script is opt-in |
| D17 | Account links are explicit, never auto-detected | Route names are a convention; skip missing routes instead of guessing |
| D18 | The shell renders `ui-app-shell__bar` by default; `show-bar="false"` disables it | One global identity block; the header becomes the contextual title, not a second brand |
| D19 | The package logo is an internal theme-safe SVG partial; `x-sui::brand` is the consumer wrapper | The package brand must not become every app's default; consumers need a standard brand link |
| D20 | `x-sui::footer` lays out consumer blocks with `ui-grid--auto`, bordered by default | Consistent footer spacing; the auth variant turns the border off |
| D21 | Alerts are contextual, toasts are transient, and the shell exposes an opt-in `alerts` slot | In-flow alerts belong to their region; global banners need one consistent seat; the slot reuses `ui-grid--auto` to place several |
| D22 | The alerts region collapses from a persisted control; the state lives on `<html>`, never in the morphed DOM | Users must reclaim the space without losing the way back; layout chrome must survive Livewire updates |
| D23 | The floating header is the shell default | It is the composition the design expects; consumers opt out with `header-floating="false"` |
| D24 | Package links opt into `wire:navigate` only when Livewire is bound | Practical SPA navigation without making Livewire a hard dependency |
| D25 | Each layer owns its Livewire matrix; the adapter ships a reusable workflow and a consumer recipe | The adapter cannot run consumer suites; consumers must not claim lanes they do not test |
| D26 | Pin core `0.4.1` and ship it in the next Laravel package patch | The mobile app-shell stretch is fixed upstream; the adapter must not carry a workaround |
| D27 | Use value-based boolean checks for boolean props and HTML attributes; reserve `has()` for presence contracts | Dynamic `:disabled="false"` and similar bindings must not leave stale state classes or attributes |
| D28 | Account links are session-aware entries with optional `guard`, `when`, and non-GET `method` | One configurable list covers independent guards, guest/auth visibility and safe POST logout without consumer markup |
| D29 | Livewire tabs use client-owned selection and stable DOM hosts; server `value` applies on mount/reopen | Livewire morphs must not race the Web Component or hide both panels |
| D30 | Prefer one active overlay per flow, restoring parent context; stacked overlays remain supported but discouraged | Native top-layer flows are fragile when nested, and `SUI-AUDIT-020` still affects Firefox |

## Deferred

| Item | Reason |
| --- | --- |
| PHP namespace flattening (`LaravelSimplestUi\LaravelSimplestUi`) | Breaking, not blocking |
| Laravel 11 / PHP 8.2 | Constraints confirmed as 8.3 + Laravel 12/13 |
| RTL styles | Upstream does not ship them |
| CSP-safe progress | Needs a markup decision (`data-value` vs inline style) |
| Filament preset | Separate integration, depends on real usage |
| Diagnostic command | Deferred until a consumer needs it (`laravel-folios`) |

## Definition of done

1. `x-sui::*` and both layout entrypoints render in a host application and inside
   an installed intermediate package without collisions.
2. Exactly one Simplest UI stylesheet and script load per document in both asset
   modes, with no duplicate source.
3. `composer test` is green (Pest, PHPStan, Pint, type coverage) and
   `npm run test:browser` passes in three engines.
4. The committed distribution build installs from a Composer artifact and serves
   the pinned core version.
5. No placeholder resources are registered or shipped.
6. `laravel-folios` runs with a single Simplest UI copy and no npm dependency of
   its own.
