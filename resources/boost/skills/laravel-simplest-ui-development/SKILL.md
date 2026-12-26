---
name: laravel-simplest-ui-development
description: >
  Configure and apply the Laravel Simplest Ui package in Laravel applications.
license: MIT
metadata:
  author: Luis Alberto Rodríguez Arellano
---

# Laravel Simplest Ui

Use this skill when a Laravel application needs to integrate the Laravel Simplest Ui package.

## Primary Goal

- apply the `luisrodonccs/laravel-simplest-ui` package's public API in the smallest correct way

## Workflow

### 1. Inspect the Laravel app context

- confirm the app is a Laravel project
- inspect the target code paths where the package should be applied
- check whether the app already imports `@luisrodonccs/simplest-ui` from its Vite entrypoints

### 2. Install and load Simplest UI

Run `composer require luisrodonccs/laravel-simplest-ui`. In the default `host`
mode, also install `@luisrodonccs/simplest-ui` with npm and import the package
entrypoint once through the configured host Vite entrypoints. It pulls in the
core tokens and styles plus the package-owned shell, theme and alert assets:

```css
/* resources/css/simplest-ui.css */
@import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/css/simplest-ui.css";
```

```js
// resources/js/simplest-ui.js
import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/js/simplest-ui.js";
```

In a clean Laravel application, register those two files in `vite.config.js`
under `laravel({ input: [...] })`. If the application already has
`resources/css/app.css` and `resources/js/app.js`, import the package entrypoints
there instead and set `laravel-simplest-ui.assets.vite` to those existing
entries. `x-sui::layout` emits the Vite tags through `@suiStyles`; do not add a
second `@vite` call for the same entries. If a custom host layout already calls
`@vite`, set `laravel-simplest-ui.assets.vite` to `[]`.

Importing the core pieces directly still works, but then the host owns
`resources/css/app-shell.css`, `resources/js/theme.js` and
`resources/js/alerts.js` and must keep them in sync. Import individual behavior
such as `@luisrodonccs/simplest-ui/components/drawer` when the app only needs
one Web Component.

Alternatively, set `laravel-simplest-ui.assets.mode` to `package` and run
`php artisan vendor:publish --tag=laravel-simplest-ui-assets`. Republish with
`--force` after upgrades. This mode includes CSS and JavaScript without Node.

### 3. Render package components

The package registers its Blade components under the `sui` prefix. Published
components may intentionally override individual package components:

```blade
<x-sui::card title="Revenue">
    <x-sui::stat label="Revenue" value="$12,480" hint="+8.2% vs last month" />

    <x-slot:footer>
        <x-sui::button variant="primary">View report</x-sui::button>
    </x-slot:footer>
</x-sui::card>
```

- `x-sui::*` components cover the documented Simplest UI CSS components and Web Components.
- Unknown attributes are forwarded, so `wire:model`, `id`, `data-*` and layout classes work.
- Boolean props and wrapper state use value semantics. Pass a real boolean when
  the value is dynamic (`:disabled="$enabled"`, `:open="$visible"`); the package
  accepts `true`, `1`, `on`, `yes` and their false equivalents without leaving
  stale classes or attributes behind. Bind native HTML boolean attributes
  (`:disabled="false"`, `:required="$required"`) on plain elements rather than
  using a string like `disabled="false"`. `wire:navigate` is a presence
  contract: an explicit attribute opts a link out of automatic Livewire
  navigation.
- `x-sui::table` makes its scrollable wrapper keyboard-focusable; set `caption`
  for the table caption and default accessible region label. `aria-label` or
  `aria-labelledby` names the region, not the table itself.
- Input, textarea and select preserve caller `aria-describedby` references and
  combine them with generated help and error references.
- Supply visible form labels and group related radios with a labeled
  `x-sui::radio-group`. Label initials avatars or hide decorative ones.
- `x-sui::fieldset legend="..."` groups controls with a native legend.
  `x-sui::interactive-avatar-group` wraps `sui-avatar-group`; provide named
  direct avatar children and optionally `show-names`. Both wrappers require
  Simplest UI 0.4.0 or newer. The existing `x-sui::avatar-group` remains a
  static CSS group.
- In Simplest UI 0.4.0, setting `open = false` or calling `close()` on a drawer
  or modal only requests closure. Wait for `sui-close` before removing the
  element or interacting with the background; `updateComplete` does not wait for
  the exit animation.
- Package strings are localized in English and Spanish through
  `laravel-simplest-ui::components.*`, including standalone components. Add a
  locale under `lang/vendor/laravel-simplest-ui/<locale>/components.php`; other
  locales fall back to `app.fallback_locale`.
- `x-sui::layout theme-toggle` renders `x-sui::theme-toggle`, a System / Light /
  Dark segmented control on `sui-tabs` (`variant="box"`), and emits `@suiTheme`
  before paint. `System` stores no key and follows `prefers-color-scheme`; Light
  and Dark persist in `localStorage['sui-theme']`. The control sets
  `data-theme`/`data-theme-choice`, dispatches `sui:theme-change` with
  `{ theme, choice }` and re-syncs after `livewire:navigated`. The switch is
  instant: transitions are disabled for one frame, so the floating header does
  not fade palettes. A strict CSP needs a nonce for both inline scripts.
- `x-sui::account-links` renders only configured routes that exist and accepts
  session-aware entries with `method` (POST forms with CSRF/spoofing), `guard`
  and `when` (`auth`/`guest`); missing routes, guards or conditions skip the
  entry. Enable it with the layout's `account-links` option or place the
  component yourself; it never invents URLs. See the main README for the entry
  schema.
- `x-sui::brand` renders the standard brand link from an image, a label, an
  initial or a slot. Use it in the `brand` slot; the package logo itself is an
  internal theme-safe SVG, not the consumer's brand.
- `x-sui::footer` wraps the `footer` slot with padding, a top border and a
  `ui-grid ui-grid--auto`; pass blocks and they become columns. Use
  `:bordered="false"` for no border; the auth variant does it automatically.
- Keep alerts contextual and in flow, use toasts for transient action feedback,
  and the layout's `alerts` slot for application-wide banners at the top of the
  main content. The region is a `ui-grid ui-grid--auto`, so each alert in the
  slot is a grid item.
- The alerts region collapses from a persisted control
  (`localStorage['sui-alerts']`, applied before paint and after Livewire
  navigation). Set `alerts-collapsible="false"` for mandatory banners; the state
  lives on `<html>`, so Livewire morphs cannot reopen it.
- A disabled `x-sui::nav-item` with `href` retains an actionable link;
  `aria-disabled` alone does not prevent navigation. Omit the link or prevent
  activation in the application. Without `href`, it is a native disabled button.
- `x-sui::tabs` / `x-sui::tab` with Livewire: keep tab selection client-owned,
  sync properties with `$wire.set('activeTab', $event.detail.value, false)` when
  needed, and preserve the host/panels with `wire:ignore.self`, stable
  `wire:key` values, a stable event wrapper and server-rendered `hidden`
  attributes. Use server `value` when mounting or reopening the surface.
- For modal/drawer flows, prefer one active overlay per flow. Remember parent
  context, close the parent and wait for `sui-close` before opening a child,
  restore the parent with its tab/selection when the child closes, and keep
  flash ownership on the surface that triggered the action; use toasts for
  transient feedback that outlives the overlay. Stacked overlays remain
  supported but are discouraged (see `SUI-AUDIT-020` in the README).
- `x-sui::tag` wraps the informational ribbon-shaped `sui-tag`; it requires the
  Simplest UI tag CSS and JavaScript, included in the full bundles.
- Use the layout classes directly: `ui-app-shell`, `ui-container`, `ui-stack`, `ui-cluster`, `ui-grid`, `ui-skip-link`.
- `x-sui::dropdown`, `x-sui::popover` and `x-sui::tooltip` render a trigger from their `label` prop; use raw `sui-*` markup for a custom trigger.
- `x-sui::app-shell` embeds an app or `variant="auth"` shell without document or
  asset tags. Its default `landmark="div"` avoids nested main landmarks; use
  `landmark="main"` only if the host does not supply one. Pass labeled navigation
  through the `sidebar` slot, or set `:sidebar="false"`.
- The optional `bar` slot renders `ui-app-shell__bar` separately from the
  contextual header. Pass `mobile-navigation` with a sidebar slot to opt into
  drawer navigation below 768px. The package entrypoints in `host` mode already
  include the navigation CSS and JavaScript and register `sui-drawer`; package
  mode includes
  these assets. Translate `navigation-label`, `open-navigation-label` and
  `close-navigation-label` as needed.
- The header floats by default: `header-floating` is on, so it is sticky and
  toggles the core `--scrolled` state with document scroll. Pass
  `header-floating="false"` for a static header, or `header-sticky` with it off
  for sticky positioning without the float. Host mode needs the adapter
  JavaScript import above. These options do not make the global bar sticky.
- With Livewire installed, `x-sui::nav-item`, `x-sui::account-links` and
  `x-sui::brand` add `wire:navigate` to their links. Configure
  `laravel-simplest-ui.navigation.navigate` (`auto`, `always`, `never`) or pass
  the `navigate` prop per component; without Livewire nothing is emitted.
- The shell renders `ui-app-shell__bar` by default with the brand; the header
  then carries the page title and the sidebar only navigation. Pass
  `show-bar="false"` to omit the bar and restore the brand in the sidebar and
  header. A custom `bar` slot replaces the default brand.
- The desktop sidebar defaults to `sidebar-mode="sticky"`; use `scroll` or
  `static` for the other core behaviors. For a sticky global bar, the host
  owns its height and the `--sui-app-shell-top-offset` value.
- `x-sui::layout` provides a complete document, skip link and main landmark;
  it invokes `@suiStyles` and `@suiScripts` automatically. Section-based views
  can extend `laravel-simplest-ui::layouts.app` and pass typed layout options
  through the `suiLayout` array.

### 4. Compose with other packages

Use `x-sui::app-shell` when the host owns the document, and `x-sui::layout` when
the package owns the full response. Never render both for one response and never
add `@suiStyles`/`@suiScripts` around an embedded shell. Verify one stylesheet,
one module script and one `<main>` in the rendered HTML.

### 5. Align versions

Read `LaravelSimplestUi::bundledVersion()` and keep a `host`-mode
`@luisrodonccs/simplest-ui` dependency compatible with it. The package pins and
bundles `0.4.1`, which keeps mobile app-shell auto rows content-sized on short
pages; use `0.4.1` or newer in host mode. In `package` mode the published build
is authoritative. The package does not compare versions at runtime.
For an explicit non-blocking package-mode publication check, call
`app(\LaravelSimplestUi\LaravelSimplestUi\Assets::class)->publishedStatus()`;
`missing`, `invalid` or `outdated` means the assets need investigation or
republishing. This does not inspect host npm assets.

### 6. Report Simplest UI incidents and proposals

When a consumer package or application finds a defect, misleading contract or missing adapter capability that belongs to Simplest UI, follow this flow instead of silently working around it forever:

1. **Confirm responsibility and minimize** the reproduction first.
   - Separate Simplest UI behavior from Laravel, Livewire, asset configuration or application misuse.
   - Collect Simplest UI, Laravel, PHP and Livewire versions, asset mode, the affected component/directive/API, a minimal snippet, expected behavior and actual behavior.
   - Keep a failing consumer test or browser reproduction when practical.

2. **Search for duplicates before creating anything.**
   - Check maintainer `PROPOSAL-*.md` files in a local Simplest UI checkout.
   - External consumers search issues:
     ```bash
     gh issue list --repo luisrodonccs/laravel-simplest-ui --state all \
       --search "<component> <keywords>" --limit 20
     ```
   - Link the existing proposal/issue instead of opening a duplicate.

3. **Apply and document a consumer workaround.**
   - Keep the consumer unblocked with the smallest local workaround.
   - Record it in the consumer's workaround inventory (for example `SUI-WORKAROUNDS.md` in OTBClients) with affected files, reason, guarding tests, SUI issue/proposal link and cleanup criteria.

4. **Create the proposal or issue.**
   - Use `references/proposal-issue-template.md` as the canonical body.
   - **Local maintainer checkout:** save it as `PROPOSAL-<slug>.md` in the Simplest UI repo. Do not commit unless explicitly asked.
   - **External consumer (no Simplest UI checkout):** prepare the issue draft and create an issue only after explicit user confirmation:
     ```bash
     gh issue create --repo luisrodonccs/laravel-simplest-ui \
       --title "[Proposal]: <short title>" \
       --body-file /tmp/sui-proposal.md \
       --label proposal
     ```
     If `gh` is unavailable or unauthenticated, leave the draft ready and point the user to:
     `https://github.com/luisrodonccs/laravel-simplest-ui/issues/new?template=consumer-proposal.yml`
   - Never publish secrets, tokens, `.env` values, personal data or sensitive logs in a proposal/issue. Do not open an issue without confirmation.

5. **Close the loop when the fix ships.**
   - Link the released Simplest UI version/fix in the proposal/issue.
   - Update the consumer's workaround inventory and remove/reduce the workaround and its docs when the new release is adopted.

The repository issue form lives at `.github/ISSUE_TEMPLATE/consumer-proposal.yml`.

## Rules, References, and Templates

- Use `references/proposal-issue-template.md` for consumer proposals/issues and `references/testing.md` for test templates.
- Load Simplest UI once per document. Do not combine host and package assets.
  For externally managed tags, use host mode with `assets.vite = []`.
- Do not copy files from the Simplest UI `dist` directory into `public/`.
- Do not use `asset('vendor/simplest-ui/...')`.
- Do not add new `<sui-*>` elements locally; the catalog is owned by Simplest UI.
- Use `--sui-*` tokens and `ui-*` classes instead of parallel color, spacing or radius values.
- Keep native semantics: `<button>`, `<a>`, `<label>`, `<table>`, `<table>` captions and accessible names.
- Use `$attributes->boolean(...)` for native boolean attributes that drive
  wrapper state or server-side logic; reserve `has()` for presence contracts
  such as an explicit `wire:navigate` opt-out. Normalize component boolean props
  with the same value semantics and test false/true toggles.
- Override a component by publishing views and editing only the file under
  `resources/views/vendor/laravel-simplest-ui/components`; missing files fall
  back to the package catalog. Use `laravel-simplest-ui.layout` for a custom
  `@extends` layout.
- Treat `dir="rtl"` as a layout switch, not full RTL support: Simplest UI does
  not ship complete RTL styles. Verify RTL locales instead of assuming them.
- `x-sui::progress` uses an inline width style; strict CSP policies need a nonce,
  hash or custom markup. Module scripts must be allowed by `script-src`.
- Livewire attributes are forwarded, but the single asset load still applies,
  including with `wire:navigate`. The adapter reinitializes navigation and
  floating headers after `livewire:navigated` and reasserts the client-owned
  `<html>` attributes (`data-theme`, `data-theme-choice`, `data-sui-alerts`)
  before paint, since `wire:navigate` copies the fetched document's attributes;
  other Livewire and Web Component interactions require application-specific
  verification.
- For a Livewire-rendered drawer or modal managing its own `open` property,
  `wire:ignore.self` preserves its attributes while children update. Livewire
  cannot then update the host element's attributes. Dispatch bubbling
  `sui:overlay-open` or `sui:overlay-close` with `id: 'element-id'` from a
  Livewire action to use the adapter bridge. Host mode must import
  `resources/js/mobile-navigation.js` and register the Web Component; package
  mode includes the bridge. Missing or unsupported targets are ignored.
- For local package development, the workbench owns
  `workbench/resources/css/simplest-ui.css` and
  `workbench/resources/js/simplest-ui.js` through Vite.

## Testing and the Livewire matrix

Livewire 3.8 and 4.4 are both maintained, and the adapter supports both. The
adapter owns its own matrix; each consumer owns the matrix for its range.

Adapter:

- `tests/Fixtures/Livewire` installs Livewire separately and runs the browser
  probe across Livewire 3.8.12 and 4.4.10, Laravel 12/13, both asset modes and
  three engines. See its README for the commands.
- `.github/workflows/livewire.yml` runs those fixture lanes, and
  `.github/workflows/livewire-matrix.yml` is the reusable workflow consumers
  call with their own test command.

Consumer (package or host application):

1. Pin the lane and refresh the lock:
   ```bash
   composer require --no-update livewire/livewire:3.8.*
   composer update --prefer-dist --no-interaction
   composer test
   ```
   Repeat with `4.4.*`. Do it in a disposable copy or restore the lock afterwards.
2. Or call the reusable workflow:
   ```yaml
   jobs:
     livewire:
       strategy:
         matrix:
           livewire: ['3.8.*', '4.4.*']
           laravel: ['12.*', '13.*']
       uses: luisrodonccs/laravel-simplest-ui/.github/workflows/livewire-matrix.yml@main
       with:
         livewire: ${{ matrix.livewire }}
         laravel: ${{ matrix.laravel }}
         test-command: composer test
   ```
3. Assert the integration contract: one document, one asset load, one `<main>`,
   no document tags in the package body view, and theme/alert state preserved
   across `wire:navigate`.
4. If a consumer cannot run both lanes, narrow its constraint to the lane it
   tests. Do not declare `^3.8 || ^4.4` without running both.

`references/testing.md` carries the Pest and Playwright templates and the full
lane recipe.

## Examples

- A settings page using `x-sui::card`, `x-sui::input`, `x-sui::select`,
  `x-sui::checkbox` and `x-sui::switch`.
- A list page using `x-sui::table`, `x-sui::badge` and `x-sui::empty`.
- A filters drawer opened programmatically with `element.open = true`.
- A confirmation flow using `x-sui::modal` and `SuiToast.show({ title, message })`.

## Anti-patterns

- do not document package internals here; keep the skill focused on adoption in Laravel apps
- do not invent `sui-*` tags, `ui-*` classes or `--sui-*` tokens that the catalog does not list
- do not duplicate the Web Component focus, Escape or ARIA behavior in application code
- do not load both asset modes, load assets twice, or wrap an embedded `app-shell` in another `@suiStyles`/`@suiScripts`
- do not mix an incompatible `@luisrodonccs/simplest-ui` version with the package's bundled version in host mode
- do not claim complete RTL support or CSP compatibility without verifying the specific component
- do not open Simplest UI issues without searching duplicates, removing sensitive data and confirming with the user
- do not leave a consumer workaround undocumented; record it with the proposal/issue link and cleanup criteria
