# ROADMAP — Laravel Simplest UI

Working roadmap for turning the package from "Blade wrappers + workbench demo" into
a distribution-safe UI layer that can be consumed by Laravel applications **and**
by other Laravel packages.

Status: **in progress** — Phases 1–6, the bounded 0.3.1 follow-up and the
Blade/Livewire decision have local implementation and validation. The Simplest
UI 0.4.0 overlay fix and its new wrappers are integrated and validated locally,
including an installed distribution artifact and the Livewire compatibility
matrix. Both builds match after an isolated dependency install of the current
working tree; a committed clean checkout and the remote assets CI job remain
unverified. Push authorization and Phase 7 (`laravel-folios`) remain, along with
the placeholder cleanup and a real intermediate-package install. Historical
0.3.0 audit notes below describe their checkpoints rather than the current
release status.

## Pre-release alignment follow-up

Before creating a remote repository or integrating `laravel-folios`, review the
package as a whole. This follow-up supersedes any earlier implication that the
previous commit alone completed the release review.

- [x] Align all layout entrypoints. `app-shell`, `layout` and the section-based
  layout must expose consistent app/auth, sidebar visibility and mode, mobile
  navigation and labels, and sticky/floating header options. Document-level
  locale, direction and theme belong to full-document layouts. Section-based
  options use typed `suiLayout` values, not text sections for booleans.
  Implemented and covered by Blade tests; full downstream integration remains.
- [x] Default the desktop sidebar to upstream sticky behavior; offer `sticky`,
  `scroll`, and `static` modes. Validate long navigation, mobile fallback,
  focus, overlays and both asset modes. The application owns sticky global bar
  positioning, measurement and `--sui-app-shell-top-offset`.
  Implemented using upstream classes. Chromium, Firefox and WebKit passed the
  workbench host browser suite, including sticky positioning and access to the
  last item of a long menu in all three modes; scroll/static modifiers were
  switched in the browser and their Blade rendering is separately tested. The
  earlier sticky suite also passed with published package assets using a
  temporary Testbench setup. Broader embedding coverage remains open.
- [x] Define and test detection or diagnosis of published assets that do not
  match the installed package. Preserve hashed files and explicit republishing;
  do not silently enforce host npm versions or automatically delete old assets.
  Decision: explicit non-blocking `Assets::publishedStatus()` reports current,
  missing, invalid or outdated by comparing published manifest entries and
  CSS/JS contents with the installed build. Rendering does not run the check.
  Publication, stale filenames or contents, invalid/missing files and forced
  republishing are tested. Full `composer test` passed: 134 tests / 502
  assertions, PHPStan, Pint and 100% type coverage.
- [x] Review distribution contents while preserving runtime resources, host
  adapter CSS/JS, bundled assets, notices and the Boost skill.
  A Git archive of `HEAD` using the working-tree export attributes retained
  these resources and excluded the development-only npm manifests and Vite
  configs. Archive contents came from `HEAD`, not uncommitted changes; a
  release archive and actual Composer dist install still require verification
  after committing. Source installs may contain development files regardless
  of archive exclusions. Placeholders remain included until their planned
  cleanup because the provider still registers them.
- [x] Define whether and how installation should offer Blade or Livewire.
  Decision: Blade is the only public API; Livewire is optional compatibility,
  not a component variant, preset or install mode. `x-sui::*` markup is
  identical in both cases. The package never loads Livewire assets, never
  requires it in production, and adds no installer. The only Livewire-specific
  integration is consumer-owned: `@livewireStyles` in the `head` slot,
  `@livewireScripts` in the `scripts` slot, the documented overlay event bridge
  and `wire:ignore.self` where a Livewire-rendered overlay manages its own
  `open` property.
  - [x] Establish the supported Laravel/Livewire version matrix and document
    Blade as the default, with Livewire optional for consuming applications.
    - [x] Select Blade as the base and keep Livewire optional, without a
      production dependency.
    - [x] Exercise the focused fixture against Laravel 12.74.0 and 13.44.1
      with Livewire 3.8.12 and 4.4.10 on PHP 8.4.27.
    - [x] Define and publish the supported version range only after completing
      the remaining integration and compatibility checks. Published in
      `README.md` (*Livewire*) as verified lanes, not an open-ended claim:
      Laravel 12.74.0/Testbench 10.12.0 and 13.44.1/11.3.0, Livewire 3.8.12 and
      4.4.10, PHP 8.4.27, both asset modes, Chromium, Firefox and WebKit.
      Phpunit, six browser flows per lane, listener counts over 20 navigation
      cycles and a dynamically added tab passed. Other minors, PHP 8.3 and
      every possible DOM update remain unverified and are stated as such.
      Registry metadata inspected on 2026-11-24: Livewire 3.8.12 and 4.4.10
      both declare PHP ^8.1 and Illuminate 10–13, so Laravel 12/13 with PHP
      8.3+ is dependency-compatible for those releases. Livewire is not a
      production dependency of this package.
  - [x] Create a reproducible Livewire test environment covering Blade controls,
    Web Components, shell navigation, DOM updates and `wire:navigate`.
    - [x] Add the isolated Composer fixture and instructions for server-side
      tests and browser probes.
    - [x] Cover a Blade input, validation/action, drawer and modal forms,
      mobile navigation, floating header and two `wire:navigate` transitions.
    - [x] Repeat the listener-cycle and dynamic-tab probes in Laravel 12/13
      and both asset modes for the selected Livewire releases.
    - [x] Validate the agreed consumer workflows in an independent Laravel host;
      investigate additional component/lifecycle scenarios only if reproduced.
      Validated by installing a locally exported distribution artifact into an
      isolated Composer project. `git archive` of `HEAD` produced 94 entries,
      including `public/build` with eight files, and excluded `tests`,
      `workbench`, `audits`, `.agents`, `.claude`, `package.json`, the Vite
      configs and both agent instruction files. The extracted copy was stamped
      `0.0.0` only inside the archive. The ZIP was rebuilt with PHP `ZipArchive`
      because `Compress-Archive` writes Windows separators and Composer rejects
      it as "No composer.json found"; Composer also needs `ext-zip` for its
      artifact repository. With that, `composer update` downloaded and extracted
      the package from an `artifact` repository, installed only the shipped
      files, published assets (`sui.version` 0.4.0) and passed PHPUnit plus the
      browser flows in Chromium, Firefox and WebKit in package mode. Host mode
      was validated by the copying path install of the same tree.
      Sandbox `R:\Laragon\www\larevel-sui-sandbox` starts from Laravel 13.44.1
      and its own initial commit. Livewire 4.4.10 was installed first, followed
      by this package through a local Composer path junction to the current
      working tree; package discovery and the two default Laravel tests passed.
      This confirms installation order only, not browser integration or a
      released Composer artifact; the junction exercises the package working
      tree rather than a release bundle.
      The sandbox now has two package-mode pages with Livewire forms, dynamic
      tabs, drawer/modal and `wire:navigate`; its HTTP tests pass with one
      published CSS/JS asset each. A Chromium mobile probe exposed a new
      composition issue: when the drawer is rendered inside a hovered
      `ui-card`, the card's computed transform creates a stacking/containing
      context, and the floating header intercepted clicks on the drawer form.
      The sandbox composition was subsequently changed to place the Livewire
      overlay components outside the transforming card. The same independent
      host, in package mode, then passed focused form, validation, dynamic tab,
      drawer/modal and `wire:navigate` checks in Chromium, Firefox and WebKit;
      hit-testing placed both overlays above the header. The original nested
      card case remains an identified composition limitation, not a core fix
      or a guarantee for other transformed ancestors. The browser probes were
      temporary.
      A separate upstream investigation recorded the finding as `SUI-AUDIT-021`
      in `audits/UPSTREAM-ISSUES.md`. Its upstream-only reproduction now runs as
      `tests/browser/overlay-transformed-ancestor.test.js` under
      `npm run test:browser`, with no Laravel or Livewire code. Against 0.3.1 it
      was deterministic: the transformed drawer and modal failed in Chromium,
      Firefox and WebKit at 375x812 and 1280x800, the backdrop measuring the
      ancestor card's box, while the untransformed control drawer passed in all
      six combinations. That confirmed a core positioning contract issue rather
      than a wrapper defect.
      The first top-layer candidate (SHA-256
      `8d7762d41b572a104ec5fc88b0839d1f6e7d439bbb55528c150bc812978ab0af`)
      passed the isolated positioning reproduction in all three engines.
      The subsequent motion and avatar candidate (SHA-256
      `56f6a6b6a79568d7899ec32de18aba0a02f26caa2471447b453c973d56a29d8b`),
      plus a safety timeout for unfinished exit animations, became the
      published 0.4.0. The package now pins 0.4.0, and the same six cases pass
      unchanged in Chromium, Firefox and WebKit at 375x812 and 1280x800 against
      it. The rebuilt workbench browser suite passes in three engines, and
      `tests/browser/overlay-motion.test.js` confirms entry and exit motion,
      scroll lock, reduced motion and the interactive avatar group. The earlier
      repro stall was a harness problem: `optimizeDeps.disabled` made Vite serve
      the `lit` module graph file by file and its dev-server close could hang
      for minutes; the harness now pre-bundles those dependencies.
      Audit material now follows the lifecycle in `audits/README.md`: the
      directory existed only while the finding was open and was replaced by the
      regression test.
      `sui-close` now follows the exit, so consumers must not treat `open=false`
      as completion.
      One open core defect, tracked as `SUI-AUDIT-020` in
      `audits/UPSTREAM-ISSUES.md`: after the page has opened and closed both
      overlays once, Escape no longer closes a stacked overlay in Firefox. The
      nested-Escape assertion is limited to Chromium and WebKit until upstream
      investigates.
      Sandbox PHP tests pass in both asset modes.
      Only `transform` is covered; other containing-block properties and the
      hover transition remain unverified.
      The independent sandbox subsequently built its own Vite entries against
      npm 0.3.1 and the Composer adapter in host mode. Its PHP tests passed in
      both asset modes, and a focused mobile browser probe passed in Chromium,
      Firefox and WebKit for form validation, tabs, overlays, navigation and
      header hit-testing. No package assets were requested in host mode. Vite
      emits preload links as well as the actual stylesheet/module tags; an
      additional CSS request was observed across `wire:navigate`, so the check
      is one asset source and one stylesheet/module tag per document, not a
      claim that navigation never requests CSS again. This validates Laravel
      13.44.1 and Livewire 4.4.10, not the full consumer/version matrix.
      The sandbox was later updated to the published 0.4.0 core and switched to
      `host` mode: `package.json` `^0.4.0`, `node_modules` 0.4.0 whose drawer
      hash matches the published tarball, and the page serving the host Vite
      build. With that configuration the same browser flows passed in Chromium,
      Firefox and WebKit: drawer and modal validation, save and close with focus
      restoration after the exit animation, Escape, scroll unlock, programmatic
      `Livewire.navigate` with an overlay open, mobile navigation with one
      navigation tree, the floating-header scroll state and a dynamically added
      tab. `php artisan test` also passed (5 tests / 27 assertions).
      One behavioral consequence was confirmed: while a top-layer overlay is
      open the rest of the document is inert, so background links cannot be
      clicked; navigation with an overlay open must be programmatic.
    Preliminary only: an isolated temporary Composer project resolved Laravel
    12.74.0, Testbench 10.12.0 and Livewire 4.4.10 on PHP 8.4.27, and
    `composer check-platform-reqs` passed. A separate checked-in Composer
    fixture at `tests/Fixtures/Livewire` now tests server-side Blade input
    rendering, Livewire validation and an action: Laravel 13.44.1, Testbench
    11.3.0, Livewire 4.4.10, PHP 8.4.27 passed one test / six assertions.
    Its version ranges are not a lockfile or a verified matrix. A focused
    browser fixture now covers a browser form,
    two `wire:navigate` transitions, mobile drawer, Escape, scroll unlock and
    floating-header scroll state. It passed on Laravel 13.44.1 / PHP 8.4.27
    with Livewire 3.8.12 and 4.4.10, in Chromium, Firefox and WebKit, for
    published package assets and a host build copied from the workbench.
    The same focused browser scenarios and both asset modes also passed on
    Laravel 12.74.0 / Testbench 10.12.0 / PHP 8.4.27 for both Livewire
    versions. At that checkpoint independent host apps and broader DOM updates
    were untested; the four lanes above and the installed distribution artifact
    later covered both asset modes in three engines. Drawer and modal coverage
    is detailed below.
  - [x] Fix only demonstrated integration failures, preserving native core
    behavior, asset ownership, focus and cleanup across navigation.
    Closed for 0.4.0: the one reproduced failure (the menu did not initialize
    after Livewire navigation) is fixed, the event bridge and the
    `wire:ignore.self` composition are documented and covered, and no further
    failure reproduced in the four verified lanes or with the installed
    distribution artifact. Focus restoration, scroll unlock and listener counts
    were checked in three engines, including the sandbox application running the
    published 0.4.0 core in host mode.
    - [x] Reinitialize the responsive shell after Livewire navigation.
    - [x] Provide the documented event bridge for drawer/modal actions and
      verify the targeted `wire:ignore.self` composition.
    - [x] Investigate further failures only when reproduced by the remaining
      lifecycle and consumer tests. No additional failure reproduced across the
      four verified lanes; any future failure becomes a registry entry before
      code changes.
    Fixed the reproduced failure where a newly navigated page did not initialize
    its menu. The adapter re-runs initialization on `livewire:navigated`, drops
    media listeners for disconnected shells and updates current floating headers.
    Further lifecycle and integration scenarios remain open.
    On Laravel 12.74 / PHP 8.4, Livewire 3.8.12 and 4.4.10 in three engines,
    a Livewire-owned drawer and modal closed when a validation update removed
    the core-managed `open` attribute. Applying `wire:ignore.self` to those
    specific hosts preserved open state while child errors and values updated;
    Escape, scroll unlocking and focus restoration passed with an explicitly
    focused stable opener. Livewire cannot update host attributes under this
    pattern. That initial test used package asset mode; subsequent host and
    Laravel 13 results follow.
    The adapter now bridges bubbling `sui:overlay-open` and `sui:overlay-close`
    events with an exact ID to registered drawer/modal APIs; invalid, missing
    and unsupported targets are ignored. A Livewire form tested opening,
    preserving state on validation failure, closing after a successful save,
    focus restoration and re-opening after navigation in Chromium, Firefox
    and WebKit, with Livewire 3.8.12/4.4.10, Laravel 12.74, PHP 8.4.27,
    and both host-workbench and published package asset modes. The same focused
    bridge and overlay scenarios passed on Laravel 13.44.1 / Testbench 11.3.0
    for both Livewire versions, both asset modes and all three engines. Wider
    lifecycle cases and independent host applications remain open.
    Further lifecycle probe: programmatic `Livewire.navigate()` while a drawer,
    modal or mobile navigation drawer was open released the scroll lock, left
    no open replacement overlay, and allowed the new mobile menu to open and
    close. It passed in Chromium, Firefox and WebKit with Laravel 13.44.1,
    PHP 8.4.27 and Livewire 3.8.12/4.4.10 in both asset modes. A focused
    single-close-call assertion after repeated navigation additionally passed
    with Livewire 3.8.12 and package assets; this is not proof of the absence
    of every possible listener leak or focus-management issue.
    An instrumented Chromium probe (`tests/Fixtures/Livewire/lifecycle.mjs`)
    observed bridge, scroll and responsive `matchMedia` listener registration
    counts through 20 shell/plain navigation cycles and viewport changes.
    Counts remained stable and the responsive count dropped to zero on the
    plain page, with Livewire 3.8.12/4.4.10, Laravel 12.74.0/13.44.1,
    PHP 8.4.27 and both package assets and the workbench host build. This is
    not a garbage-collection or general leak audit.
    A Livewire action adding a tab inside `sui-tabs` with `wire:ignore.self`
    and selecting it passed in Chromium, Firefox and WebKit for both Livewire
    versions on Laravel 12.74.0/13.44.1 / PHP 8.4.27 with both asset modes.
    Other dynamic tab operations and other versions remain unverified.
  - [x] Add regression tests and document the verified compatibility matrix,
    limitations and host/package asset requirements.
    - [x] Keep the focused fixture and browser regression cases in the repository,
      and document the event bridge, asset imports and `wire:ignore.self` tradeoff.
    - [x] Publish the support matrix referenced in the version-matrix item
      after the independent consumer validation; do not duplicate the task.
      Published in `README.md` (*Livewire*) and
      `tests/Fixtures/Livewire/README.md`, with the 0.4.0 close lifecycle.
  - [x] Design installation and diagnostic commands after integration decisions;
    never overwrite consumer configuration or layouts without explicit consent.
    Decision: no installer command. Asset mode, Vite entries and Livewire
    wiring depend on the application's build and must stay manual and
    documented. A read-only diagnostic is deferred until a real consumer
    (`laravel-folios`) shows it is needed; any future command must not modify
    consumer files without explicit consent.
  Filament is a separate, deferred integration, not an installation alternative.
- [ ] Only after the above decisions, remove or replace unused scaffold
  resources and their registrations, tests and documentation. The currently
  published placeholder migration creates a real, unnecessary table; routes,
  translation, view and command are also placeholders. Do not instruct
  consumers to run that migration as an installation requirement.
- [ ] Validate a Laravel host and an intermediate package, both asset ownership
  modes, published upgrades and the layout contracts. Document remaining
  manual assistive-technology and CI limitations.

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

- 40 anonymous Blade components in `resources/views/components/*.blade.php`
  (including the layout and app shell, with no prefix in the filenames).
- Registered under the `sui` prefix in `LaravelSimplestUiServiceProvider::boot()`
  via `Blade::anonymousComponentPath($path, 'sui')`, so the public form is
  `x-sui::*`. Registration is idempotent and honours published components.
- Package views live under the `laravel-simplest-ui::` namespace
  (`loadViewsFrom`); published components take precedence over the package
  catalog, which remains the fallback for files that have not been overridden.
- The workbench demo uses the full-document layout and shared app shell.
- The shell, full-document layout, asset directives and package build are
  available. Remote CI verification of the committed build remains pending.
- Public API today: `componentsPath()`, `layout()`, `assetMode()`, `bundledVersion()`.
- Workbench: Testbench + Vite (`workbench/resources/{css,js}/simplest-ui.*`),
  provider manually registered in `testbench.yaml`, demo served at `/`.
- Last full PHP validation: 136 tests / 516 assertions, PHPStan, Pint and
  100% type coverage. Browser regression tests also cover the responsive shell.
- Package constraints: PHP `^8.3`, `illuminate/support ^12.0||^13.0`.
- Simplest UI npm: registry release `@luisrodonccs/simplest-ui` 0.4.0, pinned
  as a dev dependency; committed clean-checkout verification remains pending.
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
| `mobile-navigation` | `false` | opt-in drawer below 768px with an app sidebar slot |
| `header-sticky` / `header-floating` | `false` | contextual header modifiers; floating follows document scroll |

Slots:

- `layout`: `head`, `bar`, `brand`, `sidebar`, `controls`, `footer`, `scripts`, default (content).
- `app-shell`: `bar`, `brand`, `sidebar`, `controls`, `footer`, default.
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
   CI rebuild check that runs `npm run build:package` and detects modified and
   untracked files. The job has not yet been verified remotely.
3. **Version drift.** The catalog is hand-written against npm 0.4.0. The bundled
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
- [x] Replace the local tarball with the published release and add a CI rebuild
      check that catches modified and untracked build files. Remote execution and
      verification from a committed checkout remain pending.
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

### Compatibility iteration — Simplest UI 0.3.0 (historical audit and 0.3.1 follow-up)

**0.3.1 follow-up (2026-11-23):** the adapter's npm dependency and package
build have been updated to the published 0.3.1 release. The upstream response
is recorded in `simplest-ui/audits/0.3.0/DECISIONS.md`: existing-node slot
reassignment is unsupported. Existing-node reassignment, disabled-tab selection
policy, deterministic SSR IDs and toast `heading` were expected in 0.4.0;
0.4.0 does not document them, so their status against the pinned version is
tracked as `needs-recheck` in `audits/UPSTREAM-ISSUES.md`. These limitations
must not be silently represented as supported by the adapter. Upstream's packed matrix
passed 54 tests across Chromium, Firefox and WebKit using a locally built 0.3.1
package; this is not independent verification of the npm tarball or the
rendered Laravel wrappers. Subsequent focused wrapper checks are recorded below;
this did not become an exhaustive audit. Committed clean-checkout validation remains open.

**Workbench check (2026-11-23):** the workbench Vite build used the npm
registry-installed 0.3.1 dependency. In Chromium 156, Firefox 157 and WebKit
27.2, the rendered demo loaded one CSS and one module script; tooltip trigger
replacement preserved the existing description and acquired the tooltip ID,
popover label updates reached its panel, modal `hide-close-button` hid the
built-in control, and a mixed modal/drawer restored the original `scroll`
overflow after closing. The Blade tag rendered its text. These are focused
host-mode checks, not a full audit, screen-reader test or complete
reconciliation of all findings. Blade tests additionally
cover false overlay props, forwarded custom close controls, toast classes
and children, and disabled tab attributes.

The same focused browser checks also passed in `package` mode in all three
engines using the published package build, with one package stylesheet and one
package module script. A temporary workbench route selected the mode and was
removed after testing; this does not cover the demo's host-owned JavaScript
controls or replace broader interaction and accessibility testing.

An isolated temporary directory containing the npm lockfile, package-build
configuration and its two entrypoints successfully ran `npm ci` and
`npm run build:package`; its build matched `public/build` byte-for-byte. This
is not yet a full clean-checkout test of the workbench. A separate Ubuntu CI
job now installs npm dependencies, rebuilds the package assets and rejects
tracked or untracked changes in `public/build`; the job has not yet run remotely.
Both synchronized upstream skill copies were compared against upstream with no
content differences.

**Isolated full-source build (2026-11-23):** a fresh temporary directory containing
the current tracked and untracked project files, including uncommitted changes
but excluding `node_modules`, `vendor` and sibling repositories, passed `npm ci`,
`npm run build` and `npm run build:package`. Both output directories matched the
current workbench and package builds byte-for-byte. This is a clean dependency
installation of the current working-tree files, not a checkout of a commit.
The new CI job still requires a remote run.

**Visual shell review before responsive follow-up (2026-11-23):** Chromium screenshots were inspected for the
workbench at 1440px and 375px, no-sidebar at 1440px and sign-in at 375px. The
dedicated header, brand/mark and controls rendered without document overflow;
the no-sidebar and auth examples rendered without the app sidebar. At 375px
the existing sidebar stacks above the header and occupies substantial initial
viewport space. That was the behavior at this checkpoint, before the opt-in
drawer; this review did not cover all themes and engines.

**Responsive shell follow-up:** the shell now supports an optional `bar` slot
and opt-in `mobile-navigation` on Blade component layouts. The drawer and sidebar
share one navigation node; the workbench demonstrates both the global bar and
contextual header. Host mode requires the documented adapter CSS/JS imports and
drawer registration; package mode includes them. At 375px, Chromium, Firefox and
WebKit verified opening, Escape, the close button, `aria-expanded`, one navigation
tree and resizing to desktop with focus returned to navigation. The same checks
passed with the package bundle injected into the workbench response; a subsequent
published-mode test is recorded below. Labels are configurable;
the breakpoint is currently fixed. Navigation activation and the no-JavaScript
fallback were also checked in the three engines. Further testing of multiple
interactive shells and manual assistive technology remains open.

**Shell follow-up:** opt-in `header-sticky` and `header-floating` use the core
header modifiers; floating state follows document scrolling through the adapter
JavaScript. The workbench demonstrates both. Mobile menu controls use the
documented SVGs and shared styling. With the header sticky and the page
scrolled, hit-testing in Chromium, Firefox and WebKit placed the menu and
filter drawers above the header; matching screenshots were inspected in
Chromium. The originally reported foreground overlap was not reproduced in
this configuration, so its cause remains unconfirmed; no speculative z-index
override was added. A checked-in browser regression suite now covers the
workbench shell in the three engines, but does not cover every embedding or
independently scrolling container.

**Published package-mode follow-up (2026-11-24):** in an isolated Testbench
public directory, `vendor:publish --tag=laravel-simplest-ui-assets` published
the current build. The workbench layout rendered its real asset directives in
package mode, and Chromium observed one published stylesheet and one module
script, each requested once with HTTP 200 and no host assets. The checked-in
shell browser suite also passed against this setup in Chromium, Firefox and
WebKit. The isolated server and publication setup were temporary, not a
checked-in automated package-mode fixture.

**Isolated rebuild after shell changes (2026-11-24):** a fresh copy of the
current tracked and untracked working-tree files, excluding ignored dependencies
and sibling repositories, passed `npm ci`, `npm run build` and
`npm run build:package`. The resulting workbench build (three files) and package
build (six files) matched the existing outputs file-for-file by SHA-256. This
is not a checkout of a commit and does not substitute for the remote CI job.

**Wrapper follow-up:** a table with a caller-provided `aria-label` or
`aria-labelledby` and no caption now exposes its scrollable wrapper as a named
region. Those attributes name the wrapper, not the table. Input, textarea and
select now combine caller-owned `aria-describedby` tokens with generated help
and error IDs without duplicates. Focused Blade regression tests cover these
cases, including empty and caller-only descriptions. `composer test` passed
108 tests / 412 assertions, PHPStan, Pint and 100% type coverage on 2026-11-23.
Further wrapper-by-wrapper rendered and browser checks are still open.

**Keyboard follow-up:** on the rendered 0.3.1 workbench in Chromium 156,
Firefox 157 and WebKit 27.2, Space toggled the switch, Enter selected a tab
and expanded an accordion item, and Escape closed the popover and drawer with
focus restored to their respective triggers. The captioned table wrapper was a
named region with `tabindex="0"`. Focus was set programmatically before key
activation; this is not a sequential-Tab reachability test. Additional Blade
tests cover accessible names without visible labels, switch role overrides,
and preservation of the valid `aria-describedby="0"` reference.

**Sequential focus and status follow-up:** on the 375px workbench in Chromium,
Firefox and WebKit, the first Tab reached the skip link and Enter focused its
main landmark target; the document had no horizontal overflow and Axe reported
no violations for the executed WCAG 2.0/2.1 A/AA rules. This is not a screen
reader or exhaustive keyboard audit. Spinner and progress wrappers now merge
the default role with caller attributes instead of emitting duplicate roles;
Blade regression tests cover both overrides.

**Historical checkpoint:** published npm registry metadata and the 0.3.0 manifest were
reviewed on 2026-11-20. The local dependency and rebuilt, uncommitted artifacts
now use 0.3.0. Contract and clean-checkout validation remain in progress.
`@luisrodonccs/create-simplest-ui` 0.1.2 declares core range `^0.3.0`; it is a
reference, not a dependency required by this existing package.

#### Contract audit: initial findings

| Surface | Evidence and classification | Follow-up |
| --- | --- | --- |
| App shell | `ui-app-shell__brand` is absent from the published 0.3.0 manifest, but is present in the published `dist/base.css`; `ui-app-shell__title` also appears in CSS but not the manifest. This is a possible upstream metadata inconsistency, not evidence that either class was removed. | Confirm intended public status upstream and inspect rendered output; avoid replacing the brand class merely because it is omitted from the manifest. |
| Shell header/topbar | The earlier adapter combined `ui-topbar` and `ui-app-shell__header`; it now renders a dedicated shell header while retaining the linked mark/title and controls. | Compare the updated result visually and verify embedded/no-sidebar use; the upstream guidance is a recommendation, not a proven required-contract violation. |
| Main landmark | Core shell contract requires a `main`; adapter defaults to a `div` to support embedding inside the host's existing `main`. | Verify the whole rendered document and upstream intent; preserve one main landmark and do not infer that nested mains are acceptable. |
| Switch | The adapter now adds `role="switch"` to the native checkbox, with a rendered regression test. | Test caller overrides and keyboard behavior. |
| Radio group | The adapter now renders `fieldset` and, when provided, the label as `legend`, with a rendered regression test. | Verify missing-label behavior and integration styling. |
| Form labels | Input, textarea and select render a visible label only when supplied; 0.3.0 requires visible associated labels. | Document and test required usage; assess existing unlabeled consumers and any deliberate accessible alternatives before enforcing props. |
| Table | Caption supplies both table and wrapper names; without it, wrapper has tabindex but no default region role/name, and arbitrary attributes target the wrapper rather than the table. | Test caption and accessible-name cases against the contract; do not assume a wrapper label names the table. Decide how to expose table naming without breaking callers. |
| Avatar | Image has an `alt` attribute; initials have no default accessible label or hidden state. | Check rendered usage and add tests/guidance for explicit labels or decorative avatars; do not infer intent from initials alone. |
| Drawer | Existing attributes are forwarded; 0.3.0 recommends an accessible custom close control when `hide-close-button` is used for mobile navigation. The manifest's drawer attributes list omits it, but the published drawer JavaScript includes the attribute and the published type declaration exposes `hideCloseButton`. | Test Blade forwarding and close/focus behavior with 0.3.0; report the metadata inconsistency upstream. Do not create duplicate close/focus behavior. |
| Skip link | Adapter adds `tabindex="0"` and a focusable main target. Upstream recommends checking engine settings rather than treating the extra tabindex as universally required. | Preserve pending evidence; retest sequential Tab and focus transfer in each engine. |
| Other components | See the source-level matrix below; dynamic slot contents and rendered behavior have not yet been exhaustively validated. | Test rendered HTML, supplied slots, variants and actual 0.3.0 behavior; do not treat source review as certification. |
| New `sui-tag` and shell options | The published full CSS and JS entrypoints include the tag. A thin `x-sui::tag` wrapper and workbench example have been added in the second iteration; shell options remain optional. | Verify tag behavior in both asset modes and browser engines. Avoid speculative shell API growth. |

#### Component-by-component source review

This is a static comparison against the published 0.3.0 manifest, not a browser
or rendered-contract certification. Consumer-provided labels, slots, states and
overrides must be tested explicitly.

**0.3.1 bounded wrapper review (2026-11-23):** the installed registry manifest
was compared with the Blade catalog and existing rendered tests. The groups
below summarize the resulting evidence and remaining consumer duties; they do
not claim exhaustive combinations or manual assistive-technology coverage.

| Wrapper group | Evidence and contract boundary |
| --- | --- |
| Button, badge, chip, card, stat, empty | Blade tests cover native button/link, variants and content/slots. Consumers choose meaningful headings, status text and next actions. |
| Input, textarea, select | Blade tests cover associated labels, help/error IDs, caller description composition, false/empty cases and explicit accessible-name attributes. Core recommends visible labels; consumers must supply them. |
| Checkbox, radio, radio-group, switch | Blade tests cover native controls, labels, `fieldset`/`legend`, disabled states and switch role. Switch Space activation was checked in three engines. Consumers provide labels and group related radios. |
| Alert, spinner, skeleton, progress | Blade tests cover status/alert roles, names, indeterminate progress, bounds and role overrides. Callers remain responsible for appropriate override semantics and progress's inline-style CSP requirements. |
| Table, avatar, avatar-group | Blade tests cover caption, named/unnamed regions, caller naming and meaningful/decorative avatars. A wrapper label names the region, not the table; consumers provide a table caption and avatar semantics. |
| Nav, nav-item, nav-group-title, topbar | Blade tests cover naming, current links, disabled markup, button fallback and topbar slots. Disabled links retain `href`: their ARIA and tabindex do not prevent activation; this limitation is documented, not silently treated as a disabled native control. |
| App-shell, layout | Blade and consumer tests cover app/auth, slots, embedded shell and asset ownership; skip-link sequential focus was checked in three engines. Visual header review remains separate. |
| Modal, drawer | Blade tests cover labels, slots, false booleans and forwarded custom close controls. Focused 0.3.1 browser checks cover mixed scroll locking, modal close-button opt-out and drawer Escape/focus restoration. Consumers supply an accessible functional custom close when hiding the built-in one. |
| Dropdown, popover, tooltip | Blade tests cover default trigger/slots; three-engine workbench probes cover popover Enter/Escape and tooltip description replacement. Custom triggers use raw elements. Reassigning slots between existing nodes is unsupported upstream. |
| Tabs, accordion | Blade tests cover labels, selected value, disabled attributes and independent accordion IDs; workbench probes cover keyboard activation in three engines. Disabled-tab selection policy (`SUI-AUDIT-013`) is `needs-recheck` against 0.4.0 in `audits/UPSTREAM-ISSUES.md`. |
| Toast, tag | Blade tests cover forwarding, content and tag variants; the rendered workbench was checked in both asset modes in three engines. Toast `title` retains the native HTML title caveat; the message-only contract is `SUI-AUDIT-003`, `needs-recheck` against 0.4.0. |

The named-region and form-description changes are covered by regression tests.
The remaining visual review, complete browser matrix, clean-checkout build and
CI run are integration gates, not evidence that every wrapper combination or
screen-reader workflow has been certified.

| Adapter components | Initial contract assessment |
| --- | --- |
| `button` | Native action has explicit type; `href` renders a link. |
| `input`, `textarea`, `select` | Label association and described-by wiring exist when the optional label/help/error props are supplied; unlabeled usage needs a policy and tests. |
| `checkbox` | Native checkbox and visible label share a label element; an empty label still needs an accessible name. |
| `radio`, `radio-group` | Individual radios use native controls; the group now uses a fieldset and a legend when a label is supplied. |
| `switch` | Native checkbox and label exist and the default switch role is present. |
| `card`, `badge`, `chip`, `stat`, `empty` | Classes and content are composed; heading, meaning and next-action recommendations depend on supplied content. |
| `alert`, `spinner`, `skeleton`, `progress` | Roles and defaults are present; test urgent/indeterminate and overridden attribute cases. |
| `table` | Focusable wrapper exists; table naming and wrapper region semantics require caption-aware and no-caption tests. |
| `avatar`, `avatar-group` | Image alt exists; initials and group content require explicit meaningful/decorative usage. |
| `nav`, `nav-item`, `nav-group-title` | Navigation and active-link semantics exist; names and active state depend on caller input. |
| `topbar`, `app-shell`, `layout` | Individual topbar structure exists; combined header composition, brand metadata, document landmark and responsive behavior need the shell decision and browser tests. |
| `modal`, `drawer` | Accessible label and title/footer slots are supported; test close-button opt-out, slot content and event/focus behavior with the published runtime. |
| `dropdown` | A trigger slot is emitted; menu item buttons are caller-provided and must be tested. |
| `tabs`, `tab` | Wrapper supplies tab `data-tab` and label; verify disabled states, selected value and runtime behavior. |
| `accordion`, `accordion-item` | Required item/trigger/content classes are emitted; verify open, disabled, multiple and keyboard behavior. |
| `popover`, `tooltip` | Wrapper emits trigger/content structure; verify accessible names, keyboard and behavior against the published runtime. |
| `toast` | Wrapper renders an element, while the upstream contract describes `SuiToast.show`; verify direct-element lifecycle and supported variants before deciding whether a change is needed. |

#### Core event and property audit — 0.3.0

On 2026-11-20, a temporary Playwright probe loaded the workbench's 0.3.0
full bundle and created raw custom elements directly, independently of Blade
wrappers. Chromium, Firefox and WebKit produced the same observations below.
This covers programmatic transitions after initial render, not all keyboard,
pointer, slot, reconnect or event timing cases.

| Surface | Observation and proposed regression coverage |
| --- | --- |
| Modal, drawer, dropdown, popover | No open/close/toggle events during the tested initial closed render. Setting `open = true`, then `false`, emits the corresponding transitions; the property reflects the `open` attribute. All tested events bubble, are composed and are not cancelable. |
| HTML boolean attributes | Setting `open="false"` results in `open === true` for all four elements. This is normal HTML boolean-attribute behavior, not a core defect. Adapters must omit the attribute for false or assign the JavaScript property. |
| Modal and drawer close | Tested programmatic, Escape, backdrop and dismiss transitions produced their respective `sui-close` reasons in all three engines; additional combinations and interaction contexts remain. |
| Dropdown toggle | `sui-toggle` fires before the tested `sui-open`/`sui-close` and carries `{open: boolean}`. The 0.3.0 manifest lists this event but omits its detail, an upstream metadata gap relevant to typed adapters; verify event ordering is intended before documenting it as guaranteed. |
| Drawer metadata | The published manifest omits `hide-close-button` and `hideCloseButton`, although its contract recommends the attribute and published JavaScript and declarations expose it. Suggested upstream regression: compare documented public attributes and properties against implementation and declarations. |
| Toast metadata and types | **SUI-AUDIT-003:** in Chromium, Firefox and WebKit, assigning `message`/`variant` properties did not change rendered output, whereas attributes did. The documented message-only `show` call rendered a literal `undefined` title; its published TypeScript options require `title`. See upstream `DEBUGGING.md` for reproduction and impact. |
| Static event inspection | Published dropdown, tabs and accordion JavaScript constructs `sui-select`/`sui-change` with the manifest's respective `{value}` or `{open}` details and `bubbles`/`composed` enabled; toast constructs a bubbling, composed `sui-dismiss`. These are source observations, not completed interaction or lifecycle tests. |
| Selection and dismissal | Additional raw-element probes in all three engines: dropdown enabled selection emitted `{value: "one"}`, disabled selection emitted nothing; tabs emitted `{value: "b"}` and ignored a disabled tab; accordion emitted `{open: ["a"]}` and ignored a disabled item; toast `dismiss()` emitted `sui-dismiss` and removed the node. These tested events bubbled, were composed and were not cancelable. These are specific tested cases, not exhaustive interaction coverage. |
| Dynamic dropdown item | In all three engines, an item added while the dropdown was open emitted no selection on a disabled `.click()`; after re-enabling it, `.click()` emitted its value once and closed the dropdown. Native `.click()` on a disabled button is suppressed by the browser, so this does not independently prove the component's disabled guard or keyboard behavior. |
| Dynamic `aria-disabled` dropdown item | In all three engines, clicking an added button with `aria-disabled="true"` left the dropdown open and emitted no selection; removing that attribute allowed one selection and closed it. Unlike native `disabled`, this exercises the component's click guard. Separate static and focused-mutation keyboard scenarios are recorded below. |
| `aria-disabled` dropdown keyboard | With A, aria-disabled B and C present before opening, ArrowDown from A focused C; Enter selected C and closed the dropdown in Chromium, Firefox and WebKit. |
| Focused dropdown item dynamically disabled | In all three engines, after B was focused and changed to `aria-disabled="true"`, Enter emitted no selection and left the dropdown open; ArrowDown then focused A. Whether A rather than C is the preferred navigation target after this mutation needs a documented policy; this probe does not establish a defect. |
| Tag | A raw `sui-tag variant="success"` retained its text, acquired `ui-tag ui-tag--success`, and generated an SVG in the three engines. This validates one variant using the workbench full bundle, not the package asset mode or all variants. |
| Dynamic tag variant | With the workbench full bundle in all three engines, setting the `variant` property success → danger → empty updated the attribute/classes, preserved a caller class and left exactly one SVG after disconnect/reconnect. This does not cover every variant, geometry or package-asset mode. |
| Tooltip | Initial `aria-describedby` linked the trigger to the generated tooltip in all three engines. Updating the `content` attribute left the generated text stale; see upstream `SUI-AUDIT-004`. |
| Declared properties | A static check of all nine manifest Web Component entries against published declarations identified missing `hideCloseButton` on modal, `content` on tooltip and `message`/`variant` on toast. This is a name-presence check only: inherited members, writeability, types and behavior require separate analysis. See `SUI-AUDIT-006`, `SUI-AUDIT-008` and `SUI-AUDIT-003`. |
| Declared CSS selectors | A static selector-presence check found every class listed across all 25 CSS component and layout entries in the published 0.3.0 `dist/styles.css`. This does not validate computed styles, selector applicability, omitted classes or visual behavior. |
| Observed attributes | Chromium runtime comparison of the manifest against `customElements.get(tag).observedAttributes` for all nine elements found two differences: modal advertises unobserved `hide-close-button` (`SUI-AUDIT-006`) and drawer observes it without listing it (`SUI-AUDIT-001`). Other listed names matched. Attribute observation alone does not prove behavior, reflection, types or default values. |
| Getter-only properties | Published popover `label`, accordion `multiple` and toast `duration` have no setters; `Reflect.set` did not update value or attribute in any of the three engines. Tooltip `content` assignment created an unrelated own property. See `SUI-AUDIT-009` and `SUI-AUDIT-008`; writeability policy requires upstream review. |
| Dialog keyboard/reconnect | Modal and drawer Escape closed with reason `escape` and restored focus to the focused origin in all three engines. Initially-open modal, drawer, dropdown and popover and their reconnection emitted no transition events in the tested case. However, reconnecting an open modal or drawer fails to reacquire the body scroll lock: `SUI-AUDIT-005`. Other focus-trap, close reason and reconnect cases remain. |
| Dialog close controls | In all three engines the tested modal and drawer emitted `dismiss`, `backdrop`, and `programmatic` close reasons, and `disable-backdrop-close` prevented backdrop dismissal. Drawer hid its close button when requested; modal did not, despite the published manifest advertising the option: `SUI-AUDIT-006`. |
| Dialog focus boundaries | With the built-in close button and two slotted buttons, sequential Tab from the last button wrapped to the close button, and Shift+Tab from the close button wrapped to the last button, for both dialog types in Chromium, Firefox and WebKit. This does not cover custom close controls or every possible focusable element. |
| Additional keyboard checks | On the workbench host at port 5150, Chromium, Firefox and WebKit: ArrowRight selected the second tab, ArrowDown focused the next accordion trigger, and a drawer with a custom footer close control wrapped Tab to its first content button and restored focus to the origin after closing. These are specific scenarios, not exhaustive keyboard coverage. |
| Dropdown and popover keyboard | In Chromium, Firefox and WebKit, Enter opened the tested dropdown and Escape closed it; Enter opened the tested popover and Escape closed it and restored trigger focus. Updating the popover `label` attribute left the panel's accessible name stale: `SUI-AUDIT-007`. A disabled tooltip trigger was linked to a tooltip ID; wrapper hover made the tooltip visible despite the manifest recommendation: `SUI-AUDIT-018`. |
| Popover trigger disabled while open | A native disabled trigger's `.click()` did not open the popover; after enabling, a click opened it. Disabling that trigger while open and pressing Escape closed it in all three engines. Active focus afterward was the disabled trigger in Chromium/Firefox but `BODY` in WebKit. The trigger cannot be reliably refocused once disabled; intended fallback and browser differences require further review. This test used native `.click()` for the disabled case, not a component-specific guard. |
| Tooltip `aria-disabled` | A focusable button with `aria-disabled="true"` showed the tooltip on programmatic focus and wrapper hover in all three engines. Native `disabled` and `aria-disabled` differ in focus semantics; product guidance remains an upstream decision under `SUI-AUDIT-018`. |
| Tooltip existing description | In all three engines, tooltip initialization replaced an existing `aria-describedby="prior"` with only the generated tooltip ID. See `SUI-AUDIT-019`; computed accessibility descriptions still need separate verification. |
| Slot structure, initial | Raw 0.3.0 elements were checked in Chromium, Firefox and WebKit. Modal and drawer shadow slots received title, default body and footer elements; without a label attribute, the dialog's `aria-labelledby` referenced the internal title container. Dropdown received trigger/default slots and tabs received both default panels. Popover and tooltip retained named trigger/content nodes in light DOM; accordion, toast and tag retained supplied content in light DOM. These DOM checks do not independently prove every accessible-name computation or visual layout. |
| Slot structure, dynamic | In all three engines, changing an existing modal/drawer title node retained the title-slot assignment and `aria-labelledby` reference; appending a tabs panel created a second tab; appending an accordion item initialized it collapsed with `aria-expanded="false"` and hidden content. Not every named-slot combination has been tested. |
| Dialog computed names | Playwright role/name locators matched the original and changed slotted title, then an explicit `label`, and the changed slotted title again after removing `label`, for modal and drawer in Chromium, Firefox and WebKit. This is a browser accessibility-name check, not a screen-reader test. |
| Slot replacement/removal | In all three engines, modal/drawer title and dropdown trigger replacements reached their shadow slots; removing them emptied those slots. Removing the active tabs panel selected the remaining tab. Popover content replacement acquired matching dialog role/ID, but removal left a dangling `aria-controls` (`SUI-AUDIT-011`). Tooltip content replacement left an uninitialized node and dangling `aria-describedby` (`SUI-AUDIT-010`). Other combinations remain untested. |
| Same-node content reinsertion | In all three engines, removing then reinserting the original popover/tooltip content node restored a matching reference because the original ID and role remained on that node; references were dangling during removal. This does not resolve replacement with a different tooltip content node. See `SUI-AUDIT-010` and `SUI-AUDIT-011`. |
| Default/footer replacement/removal | In Chromium, Firefox and WebKit, modal and drawer default and footer replacements were assigned to the expected shadow slots; removing them emptied those slots. The dropdown default slot similarly reflected replacement/removal. Toast and tag retained the replacement light-DOM text and removed it when requested. These checks do not cover all dynamic nested content or accessibility behavior. |
| Trigger replacement/reinsert | In all three engines, replacing and reinserting a popover trigger while open gave it `aria-controls` targeting the panel. Dropdown retained its internal button's `aria-controls` and open state after replacing/reinserting the slotted label. Tooltip's replacement trigger lacked `aria-describedby` even after reinsertion: additional `SUI-AUDIT-010` evidence. This probe did not test focus on the removed node or listener behavior. |
| Trigger replacement interaction | With popover and dropdown already open, replacing the respective trigger or slotted trigger label and clicking the new trigger/internal button closed the component with one open and one close event in all three engines. The removed trigger was not focused in this case. |
| Focused content removal | In all three engines, removing the focused slotted button from an open modal or drawer moved document focus to `BODY`; the next Tab focused the built-in close button. This observation alone does not decide whether immediate recovery is required; custom-close and other removal cases remain. |
| Focused popover content replacement | In all three engines, replacing a focused button inside an open popover moved focus to `BODY` without emitting another transition event; Escape then closed the popover, restored focus to its trigger and emitted one `sui-close`. Expected immediate focus recovery is not specified here; other replacement sequences remain. |
| Focused popover content removal/reinsertion | Removing the whole content while a descendant was focused left the popover open, focus on `BODY`, and a dangling `aria-controls`; reinserting the same node restored the visible panel and matching reference without a transition event. Tested in all three engines; see `SUI-AUDIT-011`. |
| Focused popover trigger replacement | In all three engines, replacing the focused trigger while open moved focus to `BODY`, kept the popover open without an extra transition, and initialized the new trigger's `aria-controls`. Escape then closed it and focused the replacement trigger. Whether immediate focus recovery is required is not established. |
| Slot reassignment and two instances | In Chromium, Firefox and WebKit, removing `slot="footer"` from a button in an open modal/drawer reassigned it from footer to default slot. Two tooltip instances received distinct description IDs with matching trigger references; selecting a tab in one of two tabs instances did not change the other, and their generated tab IDs differed. Other slot changes, events and cross-instance scenarios remain. |
| Trigger slot reassignment | Moving `slot="trigger"` from one existing button to another on popover and tooltip left the old ARIA reference on the former button and did not assign one to the new button, in all three engines. For popover in the tested DOM order, clicking the new trigger did not open it while clicking the former trigger did. Intended dynamic support remains open: `SUI-AUDIT-015`. |
| Explicit trigger precedence | With an unmarked button before an explicitly slotted trigger, the former received the ARIA association on initial render for both popover and tooltip in all three engines. Published selectors are document-order based; intended support for this markup requires upstream review: `SUI-AUDIT-016`. |
| Concurrent scroll locks | Same-type pairs of modals or drawers preserved the body lock and original `overflow: scroll` in both tested close orders. Mixed pairs failed when the first-opened closed first, but restored correctly when the last-opened closed first, in all three engines: `SUI-AUDIT-012`. Other initial overflow values and disconnect cases remain untested. |
| Reconnection and listeners | After three remove/reinsert cycles while closed, a single click produced one open/change event for popover, accordion and dropdown in each browser. This checks a specific duplicate-listener symptom, not complete listener/observer cleanup or memory leaks. |
| Detached document events | In all three engines, an open popover or dropdown removed from the document did not close or emit `sui-close` when the document received click and Escape; after reinsertion, a document click closed it once. This checks these specific listeners, not memory retention or all lifecycle resources. |
| Toast timer disconnect/reconnect | With `duration=100`, a toast removed immediately did not emit `sui-dismiss` during a 250ms wait. After reinsertion, it emitted one dismiss and removed itself within 250ms in all three engines. Timing and other mutation sequences remain untested. |
| Two toast instances | In all three engines, an 80ms toast dismissed once while a second toast with `duration=0` remained connected; manually dismissing the latter emitted its own event and removed it. This does not cover all timing races or container stacking. |
| Toast host classes | In all three engines a supplied host class disappeared on connection and another supplied class disappeared on a variant change. Whether host classes are part of the intended contract requires upstream review: `SUI-AUDIT-017`. |
| Concurrent dialog Escape | With a modal opened before a drawer, a single Escape closed both and emitted two `sui-close` events in all three engines. Intended support and stacking policy are unresolved: `SUI-AUDIT-014`. |
| Dynamic tabs disabled state | Adding `disabled` to the selected panel did not update the corresponding shadow button after two animation frames; a later label mutation refreshed it, leaving the disabled button selected. Removing the panel selected the remaining tab. Reproduced in all three engines; see `SUI-AUDIT-013` for the unresolved selection policy. |
| Initial disabled tabs | In all three engines, an initially disabled first or explicitly selected tab fell back to an enabled tab when one was available. With all tabs disabled, the first remained selected with its panel visible and all tab buttons had `tabindex="-1"`; intended all-disabled behavior needs upstream clarification, recorded under `SUI-AUDIT-013`. |
| Dynamic accordion disabled state | In all three engines, adding `disabled` to a closed item prevented the tested click; removing it allowed the item to open and closed the previously open item in single-open mode. Removing the newly opened item removed it from the DOM. Additional keyboard, focus and emitted-event combinations remain untested. |
| Focused accordion item dynamically disabled | In all three engines, adding `disabled` to the focused item prevented Enter from opening it or emitting `sui-change`; ArrowDown then focused the next trigger. Re-enabling, removal while focused and other key sequences remain untested. |
| Remaining cases | Full slot behavior, other keyboard interactions, focus traps, accessible alternatives and package-asset browser mode remain unverified. No blanket compatibility claim is implied. |

The temporary probe is exploratory evidence rather than a checked-in regression
suite; reproduce findings against the published package independently before
changing upstream. No core repository was modified.

Upstream review queue: `R:/Laragon/www/simplest-ui/DEBUGGING.md`, findings
`SUI-AUDIT-001` (drawer metadata), `SUI-AUDIT-002` (dropdown event detail) and
`SUI-AUDIT-003` (toast contract/runtime/types), `SUI-AUDIT-004` (dynamic
tooltip content), `SUI-AUDIT-005` (dialog scroll lock after reconnect), and
`SUI-AUDIT-006` (modal close-button metadata/runtime mismatch) and
`SUI-AUDIT-007` (dynamic popover accessible name), `SUI-AUDIT-008` (tooltip
property metadata), `SUI-AUDIT-009` (property writeability),
`SUI-AUDIT-010` (tooltip content replacement), `SUI-AUDIT-011`
(popover content removal), `SUI-AUDIT-012` (mixed dialog scroll locks), and
`SUI-AUDIT-013` (dynamic disabled tabs), `SUI-AUDIT-014` (concurrent Escape),
`SUI-AUDIT-015` (trigger slot reassignment), `SUI-AUDIT-016`
(explicit trigger precedence), `SUI-AUDIT-017` (toast host classes), and
`SUI-AUDIT-018` (disabled tooltip hover), and `SUI-AUDIT-019` (tooltip
description preservation).
Only the review queue was added
in the upstream checkout; no upstream implementation was changed.

#### Shell alternatives for review

1. **Dedicated shell header:** render a `ui-app-shell__header` with title and a
   wrapping controls group; use standalone `x-sui::topbar` only without a shell.
   This aligns with the upstream recommendation but may change the existing
   linked brand/mark appearance and semantics.
2. **Explicitly compose both:** use a separate topbar nested inside the shell
   content and keep the shell header as a distinct region only where needed.
   This preserves the independent primitives but may create two visual bars.
3. **Retain the current combined header:** lowest API disruption, but it combines
   two independently documented primitives on one node; test CSS precedence and
   responsiveness and document the deliberate divergence if retained.

Implementation under review: alternative 1 uses a dedicated shell header,
retaining the linked title, mark, controls, brand and sidebar. Automated
browser and Axe checks have run; side-by-side visual review and embedded-case
browser verification remain.

#### Iterations and gates

##### Prioritized dynamic integration matrix

**Reconciled scope, 2026-11-21:** the evidence table above records the completed
spot checks and findings. The checklist below defines **8 test cases** for this
bounded core audit, with **0 remaining in this matrix**; these are not individual browser executions. Run each
case in Chromium, Firefox and WebKit against the published 0.3.0 assets; record
the loaded version/source and asset owner. A case is complete when observations
and limitations are recorded for every engine, including failures linked to an
upstream finding. A failing contract is **not** a passing test or proof of full
compatibility. Do not expand into every possible combination; record new material
issues and obtain a scope decision if they invalidate this plan.

1. [x] **Trigger recovery:** while open, remove and reinsert the original
   popover trigger, then activate it; replace and activate a tooltip trigger
   with an existing description. Record events, focus and ARIA references.
   In all three engines, removing the focused popover trigger moved focus to
   `BODY`; after reinsertion its click closed once and retained `aria-controls`.
   The replacement tooltip trigger retained its existing `prior` description,
   but did not acquire the tooltip ID (`SUI-AUDIT-010`). Focus was tested, not
   tooltip hover activation; observation complete with a known failure.
2. [x] **Content recovery while focused:** for an open drawer with a custom
   close control, remove the focused content button and check Tab, Escape,
   close event and focus restoration. Modal/drawer with built-in close and
   popover content removal were already spot-checked. In all three engines the
   focus moved to `BODY`, Tab reached the custom close button, and Escape closed
   once with reason `escape` and restored the origin. Immediate focus recovery
   policy is not assumed.
3. [x] **Dynamic slot assignment:** move a popover content node away from and
   back to `slot="content"` while open; inspect visibility, accessible role,
   trigger association and event counts. Modal/drawer footer reassignment and
   trigger reassignment findings are already recorded. In all three engines the
   existing node remained visible, role `dialog`, and associated with the
   trigger without extra transition events; the node retains its
   `ui-popover__content` fallback class, so this is not an absent-content test.
4. [x] **Computed accessible descriptions:** with an existing description and
   tooltip content, inspect the computed trigger description before and after
   replacing the tooltip content; compare to the IDREF observations in
   `SUI-AUDIT-010` and `SUI-AUDIT-019`. Playwright role/description locators in
   all three engines matched the tooltip but not the preexisting description
   initially; after replacement neither old nor new description matched. This
   does not replace a screen-reader test.
5. [x] **Focused tab mutation:** focus an enabled tab, dynamically disable it,
   attempt keyboard activation, re-enable it, then replace/remove its panel;
   record selection, focus, emitted events and ARIA references. The existing
   disabled mutation is `SUI-AUDIT-013`: in all three engines, focused B was
   selected by Enter despite disabling its panel; replacement retained B and
   removal selected A. Tested shadow buttons had no `aria-controls`; evaluate
   cross-shadow accessibility separately. Observation complete, contract fails.
6. [x] **Focused accordion mutation:** open and focus an item, disable and
   re-enable it, then remove it; record focus, expanded state, IDs/ARIA and
   event counts. In all three engines disabled Enter produced no extra change,
   re-enabled Enter closed it once, removal moved focus to `BODY` without an
   extra change, and the remaining trigger's `aria-controls` matched its panel
   ID. Expected focus recovery after removal remains unspecified.
7. [x] **Two-instance isolation:** mutate or remove content in one of two open
   popovers and check the other instance's ID, open state, events and focus.
   Independent tabs, tooltip IDs and toast instances were already spot-checked.
   Removing content in one open popover left the other's reference, open state
   and focused descendant unchanged, with no additional events, in all three
   engines. This does not prove general multi-instance isolation.
8. [x] **Mixed dialog cleanup:** with modal and drawer open, remove the first
   opened element, close the remaining element and check the original body
   overflow and events; repeat for both open orders. In all three engines, the
   body unlocked on removal and remained locked after final close; only the
   remaining element emitted close. Added to `SUI-AUDIT-012`. This completes the
   observation, not a successful contract assertion.

Portable reproductions for cases 1–8 are preserved upstream as
`MATRIX-1`–`MATRIX-8` in `simplest-ui/audits/0.3.0/reproduce.mjs`, and the
findings as `SUI-AUDIT-001`–`019`. The Laravel workbench probes are no longer the
only evidence.

**Separate closure work, not another test count:** preserve executable,
version-pinned reproductions in a maintained location, document the exact
browser/tool versions and limits of automated accessibility checks, and record
whether manual assistive-technology testing was available. The current temporary
probes are exploratory and do not constitute a reproducible regression suite.
The upstream `audits/0.3.0/reproduce.mjs` now provides portable reproductions for
all 19 findings and the eight matrix cases against npm 0.3.0; it was run in three
engines and records browser versions. Some entries cover one representative case
only, and it remains observational rather than a regression suite. Accordion panel
IDs are generated per run and need normalization before mechanical comparison. No
screen reader was used in that run.
Do not modify upstream implementation or copy its code without authorization.

**Upstream decision gate:** once the audit is consolidated, have the Simplest UI
agent start with `simplest-ui/audits/0.3.0/HANDOFF.md`, then review
`SUI-AUDIT-001` through `SUI-AUDIT-019` and the matrix in
`simplest-ui/DEBUGGING.md`. Distinguish runtime defects, metadata gaps and
expected behavior. Decide whether another published core release is required
before declaring Laravel compatibility; do not silently compensate for core
defects in framework adapters.

`audits/UPSTREAM-ISSUES.md` is the single index for these findings: it maps
`SUI-AUDIT-001`–`019` to their status against the pinned 0.4.0 and owns newer
entries such as `SUI-AUDIT-020`. Re-verify the `needs-recheck` rows before
filing; do not file from the 0.3.0 prose alone.

##### Historical 0.3.0 delivery checklist

This checklist records the audit checkpoint, not current completion status.
The bounded 0.3.1 follow-up and remaining gates are summarized above.

- [x] Verify the published npm versions and inspect the 0.3.0 manifest.
- [x] Record initial evidence, compatibility risks and outstanding audit work.
- [x] Inventory all wrappers against 0.3.0 manifest requirements at source level,
      and inspect relevant published shell CSS and drawer declarations/runtime.
- [ ] Verify the matrix with rendered HTML and 0.3.0 runtime behavior; distinguish
      required contracts from recommendations and consumer responsibilities.
- [ ] Audit published core manifests, exports, classes, attributes, slots,
      types and events against the packaged implementation and examples;
      record reproducible upstream findings without editing the core.
      Registry package 0.3.0: all 43 declared export targets exist, and all 9
      manifest Web Component imports have corresponding export entries. This
      checks file presence and mappings, not runtime behavior or all contracts.
- [x] Add a thin tag wrapper, demo, Blade tests, documentation and bundle checks.
- [x] Run package validation after adding tag: `composer test` passed with
      93 tests / 372 assertions, PHPStan, Pint and 100% type coverage. After the
      subsequent form tests, the last full run passed 95 tests / 375 assertions.
- [ ] Cover negative and combined cases: missing labels, disabled and boolean
      attributes, multiple instances, unique IDs, and keyboard/focus behavior.
      Added checks for explicit `disabled=false` and distinct generated input IDs.
- [ ] Agree on the shell header/brand composition and landmark interpretation;
      identify any unavoidable public API changes before implementation.
- [x] Replace the local tarball with registry version `0.3.0`, update lockfile,
      and synchronize upstream Simplest UI skill copies without local edits.
- [ ] Adapt wrappers and tests while preserving `x-sui::*`, app/auth variants,
      slots, embedded shell behavior and exclusive `host|package` asset ownership
      unless a documented incompatibility requires an approved change.
- [ ] Add focused rendered-contract tests and cross-package integration tests.
      Verify all component requirements rather than relying only on snapshots.
- [x] Rebuild the workbench and package artifacts, manifest, version,
      upstream licence and bundled dependency notices; inspect changed files.
- [ ] Run `composer test`; test both asset modes, publishing/upgrades, no duplicate
      assets, keyboard and focus, and mobile/desktop in both themes with Chromium,
      Firefox and WebKit and an automated accessibility audit.
      Automated workbench checks covered dashboard, auth and no-sidebar at
      375/1440px in both themes, across Chromium, Firefox and WebKit; Axe found
      no violations in the executed WCAG 2.0/2.1 A/AA rules. This does not replace
      manual assistive-technology or exhaustive component contract testing.
      The earlier base-migration run passed 92 tests / 361 assertions; the latest
      full run passed 95 tests / 375 assertions. An earlier parallel run hit the
      known intermittent Windows Testbench cache rename error; a retry passed.
- [ ] Confirm the new package-assets CI job remotely. Both npm builds matched
      byte-for-byte in an isolated clean dependency install of the current
      working-tree files without a sibling repository; a committed checkout has
      not been tested because these changes are not yet committed.
      Report any nondeterminism; do not push without authorization.
- [ ] Update README, package-author guide, Boost skill, upgrade guide, changelog
      and this roadmap after behavior is verified; request review before commit.

**Asset ownership remains unchanged:** the workbench builds its own Vite
entrypoints; production uses either host Vite assets or the package's published
CSS and JavaScript, never both. Package mode remains valid if the rebuilt bundle,
licences and all required behaviors are verified.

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
| Re-verifying `SUI-AUDIT-001`–`019` against 0.4.0 | Indexed in `audits/UPSTREAM-ISSUES.md`; only `needs-recheck` rows remain |
| Filing upstream issues | Needs a remote repository; the registry maps 1:1 to issues |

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
