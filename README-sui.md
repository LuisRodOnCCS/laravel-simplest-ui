# Simplest UI for Laravel package authors

> This is the package-author reference for the asset contract, layout and
> component catalog. The main installation and usage guide is [README.md](README.md).
> Keep both documents in sync when the catalog or asset contract changes.

Blade components, a shared layout and a workbench demo for
[`@luisrodonccs/simplest-ui`](https://www.npmjs.com/package/@luisrodonccs/simplest-ui).

```bash
composer require luisrodonccs/laravel-simplest-ui
```

## Blade components

The service provider registers the package components, so they are available in
any Blade view without extra wiring:

```blade
<x-sui::card title="Revenue">
    <x-sui::stat label="Revenue" value="$12,480" hint="+8.2% vs last month" />

    <x-slot:footer>
        <x-sui::button variant="primary">View report</x-sui::button>
    </x-slot:footer>
</x-sui::card>
```

Available components:

| Blade component | Simplest UI primitive |
| --- | --- |
| `x-sui::layout`, `x-sui::app-shell` | Layout |
| `x-sui::button`, `x-sui::badge`, `x-sui::chip`, `x-sui::alert` | CSS |
| `x-sui::spinner`, `x-sui::progress`, `x-sui::skeleton` | CSS |
| `x-sui::card`, `x-sui::empty`, `x-sui::stat`, `x-sui::table` | CSS |
| `x-sui::avatar`, `x-sui::avatar-group` | CSS |
| `x-sui::fieldset` | CSS (Simplest UI 0.4.0+) |
| `x-sui::interactive-avatar-group` | Web Component (Simplest UI 0.4.0+) |
| `x-sui::input`, `x-sui::textarea`, `x-sui::select` | CSS |
| `x-sui::checkbox`, `x-sui::radio`, `x-sui::radio-group`, `x-sui::switch` | CSS |
| `x-sui::nav`, `x-sui::nav-item`, `x-sui::nav-group-title`, `x-sui::topbar` | CSS |
| `x-sui::drawer`, `x-sui::modal` | Web Component |
| `x-sui::dropdown`, `x-sui::popover`, `x-sui::tooltip` | Web Component |
| `x-sui::tabs` + `x-sui::tab` | Web Component |
| `x-sui::accordion` + `x-sui::accordion-item` | Web Component |
| `x-sui::toast` | Web Component |
| `x-sui::tag` | Web Component |
| `x-sui::theme-toggle`, `x-sui::account-links` | Package helpers |
| `x-sui::brand`, `x-sui::footer` | Package helpers |

Components render standard `sui-*` markup and forward unknown attributes, so
`wire:model`, `id`, `data-*` and layout classes keep working. The dropdown,
popover and tooltip components render a trigger from their `label` prop; use the
raw `sui-*` markup when you need a custom trigger element.

Layout classes (`ui-app-shell`, `ui-grid`, `ui-stack`, `ui-cluster`,
`ui-container`, `ui-skip-link`) are used directly in Blade, as shown in the
workbench demo.

## Boolean attributes and dynamic bindings

Boolean component props use value semantics: pass a real boolean when the value
is dynamic (`:disabled="$portalAccessEnabled"`, `:open="$isOpen"`). The adapter
normalizes bound and string values consistently for `true`, `1`, `on`, `yes`
and their false equivalents; false-like values do not leave state classes,
`open`, `multiple`, `hidden` or ARIA state behind.

Components that derive wrapper state from a native boolean attribute read it
with `$attributes->boolean(...)`, not `$attributes->has(...)`. `has()` is
reserved for presence contracts: an explicit `wire:navigate` attribute opts a
link out of the automatic Livewire navigation directive even when its value is
false. Native boolean attributes forwarded to plain HTML elements follow
Laravel's attribute-bag behavior, so bind dynamic values with `:disabled="..."`,
`:required="..."`, `:readonly="..."`, `:multiple="..."` and similar syntax when
the value is not a constant `true` or omitted.

## Account links and session controls

`x-sui::account-links` can render GET navigation links and non-GET actions
(POST forms with CSRF and method spoofing) from one configurable list. Entries
may declare `guard` and `when` (`auth` or `guest`) so multiple guards can expose
independent login/logout controls; missing routes, guards and unmet conditions
skip the entry. Forms are full-page submissions and never receive
`wire:navigate`; see the main README for the complete entry schema.

## Livewire consumer patterns

For `sui-tabs` inside Livewire, keep selection client-owned while the surface is
open. Sync the property without a request (`$wire.set('activeTab',
$event.detail.value, false)`), keep `wire:ignore.self` on the host and panels,
use stable `wire:key` values, keep the listener on a stable wrapper and render
inactive `hidden` attributes from the server. Use server `value` when mounting
or reopening.

For overlays, prefer one active overlay per flow: close the parent and wait for
`sui-close`, open the child, then reopen the parent and restore its tab or
selection when the child closes. Keep page flash on the page, overlay flash in
the overlay, and use toasts for transient feedback that outlives the overlay.
Stacked overlays remain supported but are discouraged; see `SUI-AUDIT-020` for
the Firefox Escape limitation. The main README contains the full examples.

## Choosing a layout entrypoint

| Entrypoint | Emits a document | Emits assets | Use when |
| --- | --- | --- | --- |
| `x-sui::layout` | Yes | Yes | The package or app owns the whole response |
| `x-sui::app-shell` | No | No | Embedding inside a host document |
| `laravel-simplest-ui::layouts.app` | Yes | Yes | `@extends` templates |

`x-sui::app-shell` keeps `landmark="div"` by default so it never creates a second
`<main>`. Use `landmark="main"` only when the surrounding document has none.
Published component views take precedence over the package catalog; components
that are not published continue to resolve from the package.
The shell renders the full-width `bar` with the brand by default; the header
shows the page title and the sidebar only navigation. Pass `show-bar="false"` to
omit it, or provide a `bar` slot to replace the default brand. The header floats
on document scroll by default; `header-floating="false"` restores the static
header and `header-sticky` keeps only the sticky positioning. Host mode must
import the adapter JavaScript.
Opt in to responsive navigation with `mobile-navigation` and a sidebar
slot; the same navigation node moves into a drawer below 768px. See the main
README for markup, translated labels and host-mode adapter imports.
The sidebar defaults to `sidebar-mode="sticky"`; `scroll` and `static` select
the other core behaviors. The section layout accepts the equivalent typed
options in its `suiLayout` array.

For two packages in the same application, exactly one layer must own the
document and the asset directives. A package that returns an embedded view
should render `x-sui::app-shell` without `@suiStyles` or `@suiScripts`.

## Asset ownership

- **Workbench (this repository):** Vite loads
  `workbench/resources/css/simplest-ui.css` and
  `workbench/resources/js/simplest-ui.js`.
- **Installed package (`host`):** the application's Vite imports own the assets.
  Node.js is required in the host.
- **Installed package (`package`):** the published CSS and JavaScript build owns
  the assets. Node.js is not required in the host.

The two modes must not be loaded together.

```css
/* resources/css/simplest-ui.css */
@import "@luisrodonccs/simplest-ui/tokens.css";
@import "@luisrodonccs/simplest-ui/styles.css";
```

```js
// resources/js/simplest-ui.js
import "@luisrodonccs/simplest-ui/components.js";
```

When using `mobile-navigation` in host mode, also import the adapter's
`resources/css/mobile-navigation.css` and `resources/js/mobile-navigation.js`
from its Composer vendor directory and register `sui-drawer`, as shown in the
main README. `header-floating` also requires the adapter JavaScript, even without
mobile navigation. Package mode includes these assets and the drawer
implementation in its published build.
The same adapter JavaScript supplies the `sui:overlay-open` and
`sui:overlay-close` event bridge for registered drawers and modals. See the main
README for the Livewire example and `wire:ignore.self` tradeoff.

In `host` mode, import these files once from the host Vite entrypoint and keep
`laravel-simplest-ui.assets.vite` aligned with that input list. In `package`
mode, publish `laravel-simplest-ui-assets` and republish with `--force` after
upgrades. The build includes the upstream licence and third-party notices for
its bundled JavaScript dependencies. Do not copy files from the package `dist`
directory into `public/` and do not use `asset('vendor/simplest-ui/...')`.

## Version alignment

The committed build records its upstream version; read it with
`LaravelSimplestUi::bundledVersion()`. This repository pins `0.4.1` in
`package.json`, `package-lock.json` and `public/build/sui.version`. In `host`
mode, install a compatible `@luisrodonccs/simplest-ui` version and upgrade both
sides together. In `package` mode, the published build is the source of truth.
The package does not enforce the match at runtime.
`app(\LaravelSimplestUi\LaravelSimplestUi\Assets::class)->publishedStatus()`
explicitly checks the published CSS and JS against the installed build; see
the main README for status values and republishing.

## Workbench demo

```bash
npm install
npm run build
composer serve
```

`npm run dev` starts the Vite dev server for the workbench entrypoints. `/`
renders a minimal consumer-style layout preview
(`workbench/resources/views/layout-preview.blade.php`); the component demo lives
at `/demo` in `workbench/resources/views/demo.blade.php` and exercises the
layout, CSS components and every registered Web Component. The navigation also
links to the auth (sign-in and registration) and no-sidebar layout examples;
those are visual examples and do not authenticate users.
