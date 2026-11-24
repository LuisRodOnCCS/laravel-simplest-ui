# Upgrading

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
  current bundled Simplest UI version is 0.3.1; verify the published assets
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
