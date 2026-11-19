# ROADMAP — Laravel Simplest UI

Working roadmap for turning the package from "Blade wrappers + workbench demo" into
a distribution-safe UI layer that can be consumed by Laravel applications **and**
by other Laravel packages.

Status: **in progress** — Phases 1–3 are complete. Phase 4's asset modes and
build are implemented; clean-checkout build verification remains pending.
Phase 5 integration, browser and accessibility checks are complete. Phase 6
documentation is complete. Phase 7 (`laravel-folios`) remains.

---

## 1. Objective

Make `luisrodonccs/laravel-simplest-ui` consumable in two ways:

| # | Consumer | Renders with | Assets loaded by |
| --- | --- | --- | --- |
| A | Laravel application (host) | `sui::layout` (full document) | the application (`host` or `package` mode) |
| B | Intermediate package (e.g. `acme/admin`) | `sui::app-shell` (body only) | the host application |
| B+ | Intermediate package in a host that does **not** use Simplest UI | `sui::app-shell` | the host document loads this package's published assets (`package` mode, Phase 4) |

Secondary objective: a single, non-duplicated layout shell shared by both models,
with zero naming collisions against host or third-party packages.

---

## 2. Current state (baseline)

- 36 anonymous Blade components in `resources/views/components/*.blade.php`
  (including the layout and app shell, with no prefix in the filenames).
- Registered under the `sui` prefix in `LaravelSimplestUiServiceProvider::boot()`
  via `Blade::anonymousComponentPath($path, 'sui')`, so the public form is
  `x-sui::*`. Registration is idempotent and honours published components.
- Package views live under the `laravel-simplest-ui::` namespace
  (`loadViewsFrom`); published components take precedence over the package
  catalog, which remains the fallback for files that have not been overridden.
- The workbench demo uses the full-document layout and shared app shell.
- The shell, full-document layout, asset directives and package build are
  available. CI reproduction of the local upstream snapshot remains pending.
- Public API today: `componentsPath()`, `layout()`, `assetMode()`, `bundledVersion()`.
- Workbench: Testbench + Vite (`workbench/resources/{css,js}/simplest-ui.*`),
  provider manually registered in `testbench.yaml`, demo served at `/`.
- Test suite: 91 tests / 357 assertions (PHPStan, Pint, 100% type coverage, Pest).
- Package constraints: PHP `^8.3`, `illuminate/support ^12.0||^13.0`.
- Simplest UI npm: a locally packed `@luisrodonccs/simplest-ui` 0.2.1 tarball
  (dev dependency); see the local development instructions in README.
- Reference implementation for `package` assets, additive publishing and the
  configurable layout: `R:\Laragon\www\laravel-folios` (see Phase 7).

---

## 3. Decisions taken

### D1 — Component namespace: prefixed

```blade
<x-sui::button />
<x-sui::layout />
```

- Implemented with `Blade::anonymousComponentPath($path, 'sui')`.
- Consequence: component files lose the `sui-` prefix (`sui-button.blade.php` →
  `button.blade.php`) so that `x-sui::button` resolves correctly. **34 renames.**
- Rationale: the `sui` prefix is owned by this package, so a host or another
  package cannot silently override the components.
- No global `x-sui-*` alias is kept (avoids two registration paths and the very
  collision we are trying to prevent).

### D2 — Layout is two pieces, plus variants

| Piece | Emits | Use case |
| --- | --- | --- |
| `sui::layout` | full document (`html`, `head`, assets hook, skip link) wrapping the shell | host application |
| `sui::app-shell` | body-only shell (no `html`/`head`/`body`/assets) | intermediate package, embedded page |
| `laravel-simplest-ui::layouts.app` | `@extends` + sections variant | teams using `@extends`/`@section` |

Variants are selected with a prop instead of extra component names:

- `variant="app"` (default): sidebar + topbar + main.
- `variant="auth"`: centered content, no sidebar (login/registration/error pages).

Shared markup lives in one partial (`partials/shell.blade.php`) consumed by
`app-shell`, `layout` and the `@extends` layout, so the shell exists once.

### D3 — Component API (props and slots)

Common layout props:

| Prop | Default | Notes |
| --- | --- | --- |
| `title` | `config('app.name')` | rendered in `<title>` (layout) and topbar (optional) |
| `brand` | `config('app.name')` | sidebar/topbar brand text |
| `mark` | first letter of `brand` | brand glyph |
| `theme` | `config('laravel-simplest-ui.theme')` | `light` / `dark`, sets `data-theme` |
| `sidebar` | `true` | `false` for auth and content-only pages |
| `landmark` | `div` for `app-shell` | `main` \| `div`; `div` prevents duplicated landmarks when embedded |
| `lang` / `dir` | `app()->getLocale()` | `dir` derived from locale (`ar`, `fa`, `he`, `ur` → `rtl`) |

Slots:

- `layout`: `head`, `brand`, `sidebar`, `controls`, `footer`, default (content).
- `app-shell`: `brand`, `sidebar`, `controls`, `footer`, default.
- `auth` variants: `logo`, `footer`, default.

`app-shell` must **never** emit `<html>`, `<head>`, `<body>`, `@vite` or a skip
link. Skip link is a document-level concern and belongs to `layout` only.

### D4 — Assets: directives + two modes

Blade directives, so no markup is hardcoded in views:

```blade
@suiStyles
@suiScripts
```

Config (`config('laravel-simplest-ui.assets')`):

```php
'assets' => [
    'mode' => 'host', // host | package
    'vite' => [
        'resources/css/simplest-ui.css',
        'resources/js/simplest-ui.js',
    ],
],
```

| Mode | Behaviour |
| --- | --- |
| `host` (**default**) | `@vite(config('laravel-simplest-ui.assets.vite'))`; the host owns and builds the entrypoints |
| `package` | reads `public/vendor/laravel-simplest-ui/build/manifest.json` and emits `<link>`/`<script>` with the hashed filenames |

There is no third mode:

- `sui::app-shell` never emits assets by design.
- A host that manages its own tags can set `assets.vite` to an empty array.

`package` mode mirrors the `laravel-folios` implementation and ships a
precompiled build committed to the repository (`public/build/`), so a host can
use the components without Node.js. The build must contain CSS **and** the Web
Components JavaScript (unlike folios, which is CSS-only).

Cache busting comes from the hashed filenames in the Vite manifest, not from a
version query string.

### D5 — Override path for components

Because `anonymousComponentPath` uses a hashed namespace, publishing views is not
enough to override a component. The provider resolves the path in this order:

```php
$published = resource_path('views/vendor/laravel-simplest-ui/components');
$package = __DIR__.'/../resources/views/components';

// Register one `sui` path and append the package directory as a fallback
// in its Blade view namespace when a published directory exists.
```

Document that overriding a single component means copying that one file into
`resources/views/vendor/laravel-simplest-ui/components/`.

### D6 — Idempotent registration

`boot()` must tolerate being executed twice (host + intermediate package) by
guarding the component path registration, e.g. a static flag or checking
`Blade::getAnonymousComponentPaths()` before appending.

### D7 — Public PHP API

Small helper surface so consumers do not hardcode paths or view names:

```php
LaravelSimplestUi::componentsPath(): string
LaravelSimplestUi::layout(): string          // 'laravel-simplest-ui::layouts.app'
LaravelSimplestUi::assetMode(): string
```

### D8 — Compatibility and lifecycle

- Stay on PHP `^8.3` and `illuminate/support ^12.0||^13.0` (confirmed).
- Pre-1.0: consumers must pin `^0.x`; minor releases may break.
- The bundled build emits `public/build/sui.version` with the npm version it was
  compiled from. `LaravelSimplestUi::bundledVersion()` reads it, and a test
  compares it against the installed version recorded in `package-lock.json`.
  This checks the version number, not whether the build matches changed source
  content bearing the same version.

### D9 — Examples

`resources/views/examples/simplest-ui.blade.php` is **deleted**. The workbench
demo becomes the single source of truth and is rewritten on top of `sui::layout`.

### D10 — Cross-package contract (documentation-level)

An intermediate package:

1. Declares `luisrodonccs/laravel-simplest-ui` in `require` (not `require-dev`).
2. Uses `sui::app-shell` (or `laravel-simplest-ui::layouts.app` if it owns the
   whole page).
3. Registers the provider in its own `testbench.yaml` + `TestCase::getPackageProviders()`
   for local development/testing.
4. Does **not** independently load or republish Simplest UI assets; the host
   document loads them once, either through its own Vite bundle or this package's
   published assets in `package` mode.

---

## 4. Considerations and risks

1. **Global CSS is document-scoped.** `styles.css` includes `@layer sui.reset`
   and `@layer sui.base` with `body{background,font}`, `*{margin:0}` and a global
   `:focus-visible`. Layering mitigates the overlap, but tokens live on `:root`
   and `[data-theme]` with `color-scheme`, so they are inherently global.
   Contract: **Simplest UI is loaded once per document.**
2. **`package` mode needs a committed build.** `public/build/` (manifest, hashed
   assets, upstream licence and `sui.version`) is committed to the repository and
   shipped by Composer. The risk is a stale build at release time, mitigated by a
   CI rebuild check remains pending until the local upstream tarball is available
   in clean checkouts. It must run `npm run build:package` and detect modified
   and untracked build files.
3. **Version drift.** The catalog is hand-written against npm 0.2.1. The bundled
   build records the exact version in `public/build/sui.version`, and a test
   compares its version against `package-lock.json`; identical version numbers
   do not prove that the build matches the exact source content.
10. **Third-party licences.** Audit and distribute notices for dependencies
    bundled in JavaScript (including Lit), not only Simplest UI's own licence.
4. **Landmarks.** `app-shell` inside a host that already renders `<main>` would
   duplicate the landmark; hence the `landmark` prop. Default for `app-shell`
   should be `div`.
5. **i18n / RTL.** `lang`/`dir` derived from the app locale; Simplest UI ships no
   RTL styles, so document this as a limitation instead of over-promising.
6. **CSP.** `x-sui::progress` emits `style="width: X%"`. Strict CSP without
   `unsafe-inline` breaks it. Decide before advertising CSP support
   (options: `data-value` + CSS, or a nonce-aware style hook).
7. **Ecosystem scope.** Livewire: custom elements re-upgrade on insertion, but
   document `wire:ignore` for stateful ones (tabs, accordion). Inertia: no Blade
   layout, out of scope. Filament: `app-shell` only, likely `components.css`
   without the reset.
8. **PHP namespace duplication.** `LaravelSimplestUi\LaravelSimplestUi\` is
   awkward for consumers; pre-1.0 is the cheap moment to flatten it to
   `LaravelSimplestUi\`. Deferred, not part of the current phases.
9. **Testbench discovery.** The provider is auto-discovered only in the host app;
   intermediate packages must register it manually in `testbench.yaml`.

---

## 5. Phases

### Phase 1 — Component catalog and namespace

- [x] Rename 34 files, removing the `sui-` prefix.
- [x] Register with prefix: `Blade::anonymousComponentPath($path, 'sui')`.
- [x] Implement the published-path override (D5).
- [x] Idempotent registration guard (D6).
- [x] Public API methods (D7).
- [x] Update all tests to `x-sui::*`.
- [x] Add a registration test: the `sui` prefix resolves, the legacy
      `x-sui-*` form no longer resolves, and booting the provider twice leaves a
      single `sui` path.
- [x] Verify with a fresh application that one published component overrides the
      package component while unpublished components fall back to the catalog.
- **Done when:** the whole suite passes with `x-sui::*` only, and the provider
      registers the resolved `componentsPath()` exactly once.

### Phase 2 — Shell

- [x] `partials/shell.blade.php` with shared shell markup based on the demo.
- [x] `sui::app-shell` with `variant`, `sidebar`, `landmark`, slots, no document
      tags.
- [x] Accessibility: sidebar accepts a labeled `<nav>`, active navigation keeps
      `aria-current`, and topbar controls are available as a slot.
- **Done when:** `app-shell` renders zero `html`/`head`/`body`/`@vite` output and
      both variants render correctly.

### Phase 3 — Layout

- [x] `sui::layout` (full document, `lang`/`dir`/`theme`, skip link, `head` and
      `scripts` slots; host-managed asset stacks).
- [x] `laravel-simplest-ui::layouts.app` for `@extends`, sharing the same shell.
- [x] Rewrite `workbench/resources/views/demo.blade.php` on top of `sui::layout`.
- [x] Delete `resources/views/examples/simplest-ui.blade.php`.
- [x] Integrate `@suiStyles`/`@suiScripts` from Phase 4.
- **Done when:** the workbench renders through `sui::layout` with no inline
      shell markup, and the Phase 4 asset directives are integrated.

### Phase 4 — Assets and version contract

- [x] Package Vite config (`vite.config.package.js`):
      `outDir: public/build`, `base: './'`, `publicDir: false`,
      `manifest: 'manifest.json'`, CSS **and** JS entrypoints.
- [x] Emit `public/build/simplest-ui.LICENSE` and `public/build/sui.version`.
- [x] Commit `public/build/`.
- [ ] Replace the local tarball with the definitive published release or another
      reproducible source; add a clean-checkout CI rebuild check that catches
      modified and untracked build files.
- [x] Generate third-party licence notices from the actual bundled dependency
      modules and publish them with the assets; fail the build on missing
      dependency metadata or licences.
- [x] Config: `assets.mode` (`host` default), `assets.vite`, `layout`, `theme`.
- [x] `@suiStyles` / `@suiScripts` for `host` and `package` modes, with manifest
      validation and an actionable `RuntimeException` pointing at
      `vendor:publish --tag="laravel-simplest-ui-assets"`.
- [x] `LaravelSimplestUi::bundledVersion()`.
- [x] Additive publish semantics: `--force` replaces the manifest and new hashed
      assets while keeping the previous hashed files.
- [x] Tests: manifest contract, package/host rendering, additive publish with
      `app()->usePublicPath()`, version drift against the lockfile.
- **Done when:** the workbench runs in `host` mode and `package` mode is covered
      by tests, including the publish/upgrade cycle.

### Phase 5 — Tests

- [x] Layout variants (app/auth), `lang`/`dir` (including `rtl`), theme.
- [x] `app-shell`: no document tags, `landmark` behaviour, `sidebar=false`.
- [x] Published component override and fallback end to end with a fresh
      application and a partial published catalog fixture.
- [x] `@suiStyles`/`@suiScripts` in each mode.
- [x] Fake consumer package fixture: its own views + provider in Testbench,
      rendering `sui::app-shell` inside a fake host app.
- [x] Fake host app test: `sui::layout` end to end.
- [x] Test consumer navigation and active state, custom host layout, published
      overrides, both asset modes and a single asset source per document.
- [x] Validate workbench visually on mobile and desktop, keyboard navigation,
      skip link, themes, auth layout, no-sidebar layout and Web Components.
      Record browser and accessibility results.
      Chromium, Firefox and WebKit: dashboard, sign-in, registration and
      no-sidebar examples at 1440px and 375px, both themes, Axe WCAG 2.0/2.1
      A/AA checks (no detected violations), one CSS and JS source, one main
      landmark, no horizontal page overflow, skip-link keyboard focus and drawer
      keyboard open/Escape/focus restoration. Auth views are visual examples and
      do not authenticate. Automated checks do not replace manual accessibility
      testing with assistive technologies.
- **Done when:** `composer test` is green with the new coverage and 100% type
      coverage is preserved.

### Phase 6 — Documentation

- [x] README: namespace change, layout/app-shell, asset modes, cross-package
      recipe, override recipe, PHP/Laravel constraints, compatibility.
- [x] README: correct the asset story — npm is required only in `host` mode;
      `package` mode works without Node.js; document the `--force` republish
      cycle after upgrades and that `app-shell` never emits tags.
- [x] README-sui: align with the new component names, layout entrypoints and
      package-author asset contract.
- [x] SKILL (`resources/boost/skills/laravel-simplest-ui-development`): adoption
      rules for consumers, `x-sui::*`, asset contract, overrides, compatibility,
      RTL/CSP/Livewire notes and anti-patterns.
- [x] CHANGELOG: breaking rename, layout and asset changes.
- [x] `UPGRADING.md` for `x-sui-*` → `x-sui::*` and the layout/asset changes.
- [x] Explain that avoiding duplicate asset sources is the integrator's
      responsibility, and document version compatibility and RTL limitations.
- **Done when:** docs mention only `x-sui::*`, and the cross-package contract is
      explicit.

### Phase 7 — Consumer validation: `laravel-folios`

Runs last, as the real-world integration test of the whole package.

- [ ] Add `luisrodonccs/laravel-simplest-ui` to `require` in
      `R:\Laragon\www\laravel-folios`.
- [ ] Audit folios' CSS, build, asset configuration and layout; remove only
      responsibilities genuinely replaced by this package.
- [ ] Adopt `x-sui::*` where useful; direct `ui-*` markup remains valid.
- [ ] Keep `ui.layout` as the host override, defaulting to
      `laravel-simplest-ui::layouts.app`.
- [ ] Reconcile `ui.assets.*` with `laravel-simplest-ui.assets.mode`, preserving
      or explicitly documenting the change from folios' `package` default to
      this package's `host` default.
- [ ] Preserve folios navigation through an adapter or named sections as needed;
      test the host's configurable layout and published views.
- [ ] Reduce its asset tests to "the layout renders and honours the mode"; the
      build contract lives in this package.
- **Done when:** folios renders the same interface with one Simplest UI copy and
      no npm dependency of its own.

---

## 6. Open items / deferred

| Item | Why deferred |
| --- | --- |
| PHP namespace flattening (`LaravelSimplestUi\LaravelSimplestUi` → `LaravelSimplestUi`) | Breaking, not blocking the layout work |
| Laravel 11 / PHP 8.2 support | Constraints confirmed as 8.3 + Laravel 12/13 |
| RTL styles | Upstream (Simplest UI) does not ship them |
| CSP-safe progress | Needs a markup decision (`data-value` vs inline style) |
| Livewire-specific tests | Only documentation for now |
| Filament preset / `components.css`-only mode | Depends on real usage |

---

## 7. Definition of done (overall)

1. `x-sui::*` components and `sui::layout` / `sui::app-shell` render in a host app
   and inside an intermediate package with no collisions.
2. The workbench demo is the only layout demo and is built from the layout.
3. `composer test` green (PHPStan, Pint, 100% type coverage, Pest).
4. A fake downstream package in the test suite proves the cross-package path.
5. Docs state the asset contract: one load per document, `host` by default,
   `package` available through the committed build and the additive republish
   cycle.
6. `laravel-folios` consumes this package with a single Simplest UI copy.
