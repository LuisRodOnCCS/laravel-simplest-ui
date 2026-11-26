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

In the default `host` mode, install `@luisrodonccs/simplest-ui` and import
compatible assets once through the configured host Vite entrypoints:

```css
/* resources/css/simplest-ui.css */
@import "@luisrodonccs/simplest-ui/tokens.css";
@import "@luisrodonccs/simplest-ui/styles.css";
```

```js
// resources/js/simplest-ui.js
import "@luisrodonccs/simplest-ui/components.js";
```

Import individual behavior such as `@luisrodonccs/simplest-ui/components/drawer`
when the app only needs one Web Component.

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
- A disabled `x-sui::nav-item` with `href` retains an actionable link;
  `aria-disabled` alone does not prevent navigation. Omit the link or prevent
  activation in the application. Without `href`, it is a native disabled button.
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
  drawer navigation below 768px. In host mode import the package's
  `resources/css/mobile-navigation.css` and `resources/js/mobile-navigation.js`
  into the host Vite entries and register `sui-drawer`; package mode includes
  these assets. Translate `navigation-label`, `open-navigation-label` and
  `close-navigation-label` as needed.
- `header-sticky` enables the core sticky header; `header-floating` also
  enables its floating-on-document-scroll state. Host mode needs the adapter
  JavaScript import above. These options do not make the global bar sticky.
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
`@luisrodonccs/simplest-ui` dependency compatible with it. In `package` mode the
published build is authoritative. The package does not compare versions at
runtime.
For an explicit non-blocking package-mode publication check, call
`app(\LaravelSimplestUi\LaravelSimplestUi\Assets::class)->publishedStatus()`;
`missing`, `invalid` or `outdated` means the assets need investigation or
republishing. This does not inspect host npm assets.

## Rules, References, and Templates

- Load Simplest UI once per document. Do not combine host and package assets.
  For externally managed tags, use host mode with `assets.vite = []`.
- Do not copy files from the Simplest UI `dist` directory into `public/`.
- Do not use `asset('vendor/simplest-ui/...')`.
- Do not add new `<sui-*>` elements locally; the catalog is owned by Simplest UI.
- Use `--sui-*` tokens and `ui-*` classes instead of parallel color, spacing or radius values.
- Keep native semantics: `<button>`, `<a>`, `<label>`, `<table>`, `<table>` captions and accessible names.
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
  floating headers after `livewire:navigated`; other Livewire and Web Component
  interactions require application-specific verification.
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
