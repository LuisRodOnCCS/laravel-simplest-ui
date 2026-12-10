# Upgrading

## Unreleased

- The floating header is now the default on `x-sui::app-shell` and
  `x-sui::layout`. Pass `header-floating="false"` for the previous static header,
  or `header-sticky` with it off for sticky positioning without the floating
  effect.
- With Livewire installed, package links (`x-sui::nav-item`,
  `x-sui::account-links`, `x-sui::brand`) add `wire:navigate` automatically.
  Configure `laravel-simplest-ui.navigation.navigate` (`auto`, `always`,
  `never`) or pass the `navigate` prop to opt out per component.
- Package-owned strings now resolve through
  `laravel-simplest-ui::components.*` and ship in English and Spanish. Component
  props still override them. Add other locales under
  `lang/vendor/laravel-simplest-ui/<locale>/components.php`.
- `x-sui::layout` accepts `theme-toggle` and `account-links`. The first renders
  `x-sui::theme-toggle` (a System / Light / Dark segmented control) and emits
  `@suiTheme`; the second renders `x-sui::account-links`. Both are opt-in.
- `@suiTheme` emits an inline script for the pre-paint theme. A strict CSP needs
  a nonce for it. The theme control emits one more inline script to preselect the
  stored choice; it needs the same nonce.
- `x-sui::account-links` reads `config('laravel-simplest-ui.account.links')` or a
  `links` prop and skips routes that do not exist.
- `x-sui::brand` renders the standard brand link from an image, a label, an
  initial or a slot. Use it in the `brand` slot; the package logo remains an
  internal theme-safe SVG, not a consumer default.
- `x-sui::footer` wraps the layout footer with padding, a top border and a
  responsive `ui-grid`; the auth variant uses `:bordered="false"`.
- The layout accepts an `alerts` slot (and section) for application-wide banners
  at the top of the main content. The region is a `ui-grid--auto`: place one
  alert per banner and they become grid items. Keep alerts contextual and use
  toasts for transient feedback.
- The alerts region now collapses from a control above the grid and remembers the
  choice in `localStorage`. Set `alerts-collapsible="false"` (or
  `alertsCollapsible` in `suiLayout`) for banners that must stay visible.
- The shell now renders `ui-app-shell__bar` by default with the brand, hides the
  duplicate brand in the sidebar and header, and shows the page title in the
  header. Pass `show-bar="false"` to keep the previous composition.

## Simplest UI 0.3.x to 0.4.0

The bundled and development Simplest UI version is now 0.4.0. In `package` mode,
republish the assets with `--force`; in `host` mode, install a 0.4.0 dependency.

### Overlay close lifecycle

`sui-drawer` and `sui-modal` now use native modal `<dialog>` elements in the
browser top layer. Transformed or clipped ancestors no longer constrain them,
content outside the active dialog is inert, and stacking follows opening order
instead of `--sui-z-modal` or `--sui-z-drawer-backdrop`.

Setting `open = false` or calling `close()` only requests closure. The dialog,
focus trap and scroll lock stay active until the exit animation finishes, and
`sui-close` fires afterwards. Wait for `sui-close` before removing an overlay,
moving navigation out of a drawer or interacting with the page behind it;
`updateComplete` does not wait for the exit. Reopening during the exit cancels
the pending close event. See the upstream
`docs/migration-0.4.0.md` for the full behavior notes.

Because the background is inert while an overlay is open, a click on a
background link cannot navigate. Close the overlay first, navigate through an
application action (`Livewire.navigate()`, a form submit) or place the control
inside the dialog. Automated tests must do the same instead of clicking the page
behind the overlay.

### New components

- `x-sui::fieldset` groups form controls with a native `<fieldset>` and legend.
- `x-sui::interactive-avatar-group` wraps the new `sui-avatar-group` Web
  Component. The existing `x-sui::avatar-group` remains a static CSS group.

## From 0.1.x to the unreleased version

### Component names are namespaced

Blade components moved from unprefixed `x-sui-*` names to the `sui` namespace:

```blade
{{-- Before --}}
<x-sui-card title="Revenue">
    <x-sui-button variant="primary">View</x-sui-button>
</x-sui-card>

{{-- After --}}
<x-sui::card title="Revenue">
    <x-sui::button variant="primary">View</x-sui::button>
</x-sui::card>
```

Replace `x-sui-` with `x-sui::` in your views. There is no alias for the old
names. A namespaced prefix avoids collisions with application components of the
same name and allows published overrides without renaming files.

### Layouts

The package now ships a shared shell:

- `x-sui::layout` renders a complete document, skip link and one `<main>`
  landmark. Use it for full pages.
- `x-sui::app-shell` renders only the shell body for embedding inside an existing
  document or another package. It never emits document or asset tags.
- `laravel-simplest-ui::layouts.app` remains available for `@extends` templates;
  publish the config to change `laravel-simplest-ui.layout`.

The old example view was removed; the workbench demo and the views in this
repository show the current composition.

### Asset loading

Load Simplest UI once per document through `@suiStyles` and `@suiScripts`, or let
`x-sui::layout` emit them.

- `host` is the default mode and requires the host to build a compatible
  `@luisrodonccs/simplest-ui` with Vite. For responsive navigation, also import
  the adapter CSS and JavaScript and register `sui-drawer`; for `header-floating`
  the adapter JavaScript is required even without responsive navigation. See
  [README.md](README.md#embeddable-app-shell) for the imports.
- `package` mode serves the committed build. Publish it with
  `php artisan vendor:publish --tag=laravel-simplest-ui-assets` and republish with
  `--force` after upgrades.
- `assets.vite = []` disables Vite emission when the host layout owns the tags.
- An unknown `assets.mode` now throws `InvalidArgumentException` instead of
  silently falling back to `host`.

Do not load both modes for one document.

### Component overrides

Published components still take precedence, but only for the files actually
present under `resources/views/vendor/laravel-simplest-ui/components`. Confirmed
overrides should keep working; rename them to match the new unprefixed file names
(for example `components/button.blade.php`).

### Version alignment

Keep the Composer package and `@luisrodonccs/simplest-ui` aligned. In `host` mode,
compare the installed npm version with
`LaravelSimplestUi::bundledVersion()`. In `package` mode, the published build
  contains the bundled version after the assets have been republished. The
  current bundled Simplest UI version is 0.4.0; verify the published assets
  after upgrading.

For a non-blocking deployment check, call
`app(\LaravelSimplestUi\LaravelSimplestUi\Assets::class)->publishedStatus()`.
It reports `current`, `missing`, `invalid` or `outdated` for the published CSS
and JavaScript; see the main README for details.

### Optional shell behavior

The `bar` slot is independent of the contextual header. `mobile-navigation`
opts in to the drawer below 768px when an app shell has a sidebar slot.
`header-sticky` enables the core sticky header, while `header-floating` also
enables its document-scroll state. These options do not make the global bar
sticky. They apply to `x-sui::app-shell` and `x-sui::layout`; see the main
README for labels, fallback behavior and asset requirements.

The sidebar now defaults to the core sticky behavior on desktop, including
internal scrolling for a long menu. Set `sidebar-mode="scroll"` or
`sidebar-mode="static"` to opt out. The section layout accepts equivalent
typed options through `suiLayout`; see the main README.
