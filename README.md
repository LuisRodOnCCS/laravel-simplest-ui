<div align="center">
    <h1>Laravel Simplest Ui</h1>
</div>

<p align="center">
    <a href="https://packagist.org/packages/luisrodonccs/laravel-simplest-ui"><img src="https://img.shields.io/packagist/v/luisrodonccs/laravel-simplest-ui.svg?style=flat-square" alt="Packagist"></a>
    <a href="https://packagist.org/packages/luisrodonccs/laravel-simplest-ui"><img src="https://img.shields.io/packagist/php-v/luisrodonccs/laravel-simplest-ui.svg?style=flat-square" alt="PHP from Packagist"></a>
    <a href="https://packagist.org/packages/luisrodonccs/laravel-simplest-ui"><img src="https://badge.laravel.cloud/badge/luisrodonccs/laravel-simplest-ui?style=flat" alt="Laravel versions"></a>
    <a href="https://github.com/luisrodonccs/laravel-simplest-ui/actions"><img alt="GitHub Workflow Status (main)" src="https://img.shields.io/github/actions/workflow/status/luisrodonccs/laravel-simplest-ui/tests.yml?branch=main&label=Tests&style=flat-square"></a>
    <a href="https://packagist.org/packages/luisrodonccs/laravel-simplest-ui"><img src="https://img.shields.io/packagist/dt/luisrodonccs/laravel-simplest-ui.svg?style=flat-square" alt="Total Downloads"></a>
</p>

Blade components for [`@luisrodonccs/simplest-ui`](https://www.npmjs.com/package/@luisrodonccs/simplest-ui).

The package registers an `x-sui::*` component catalog for the Simplest UI CSS
components, layout helpers and Web Components, plus a workbench demo used during
package development. Load assets through the host's Vite build or the package's
published CSS and JavaScript.

- [Requirements](#requirements)
- [Installation](#installation)
- [Asset ownership](#asset-ownership)
- [Usage](#usage)
- [Blade components](#blade-components)
- [Publishing resources](#publishing-resources)
- [Artisan command](#artisan-command)
- [Local development](#local-development)
- [Testing](#testing)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [Security vulnerabilities](#security-vulnerabilities)
- [Credits](#credits)
- [License](#license)

## Requirements

- PHP 8.3 or newer
- Laravel 12 or 13 (`illuminate/support`)
- Node.js and npm to install and bundle Simplest UI assets

## Installation

Install the package via Composer:

```bash
composer require luisrodonccs/laravel-simplest-ui
```

The service provider is auto-discovered. It merges the package configuration,
loads the package views, translations and routes, and registers the Blade
component catalog under the `sui` prefix:

```php
Blade::anonymousComponentPath(
    app(\LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi::class)->componentsPath(),
    'sui',
);
```

Because of that registration, `x-sui::*` components are available in every Blade
view. The prefix avoids collisions with unprefixed component names; applications
can still deliberately override published component views.

For the default host asset mode, install the front-end package in your application:

```bash
npm install @luisrodonccs/simplest-ui
```

## Asset ownership

Choose one asset owner per document:

- **`host` (default):** the host installs Simplest UI and builds its own Vite
  entrypoints. Configure `laravel-simplest-ui.assets.vite` to match those entries.
- **`package`:** set `laravel-simplest-ui.assets.mode` to `package` in the
  published config, then run:

  ```bash
  php artisan vendor:publish --tag=laravel-simplest-ui-assets
  ```

  This loads the package's precompiled CSS and Web Component JavaScript without
  requiring Node in the host. After upgrading the package, republish with
  `--force` to update its manifest; existing hashed files are retained.

`x-sui::layout` calls `@suiStyles` and `@suiScripts` automatically.
In host mode Laravel's Vite renderer emits both CSS and JavaScript from
`@suiStyles` (module scripts are deferred); `@suiScripts` emits nothing.
Set `assets.vite` to `[]` if the document loads its own tags instead.
`x-sui::app-shell` never emits assets.

Import the public entrypoints once from your own Vite configuration:

```css
/* resources/css/simplest-ui.css */
@import "@luisrodonccs/simplest-ui/tokens.css";
@import "@luisrodonccs/simplest-ui/styles.css";
```

```js
// resources/js/simplest-ui.js
import "@luisrodonccs/simplest-ui/components.js";
```

```js
// vite.config.js
import laravel from 'laravel-vite-plugin';

export default {
    plugins: [
        laravel({
            input: ['resources/css/simplest-ui.css', 'resources/js/simplest-ui.js'],
            refresh: true,
        }),
    ],
};
```

When not using `x-sui::layout`, load the configured assets from your layout:

```blade
@suiStyles
{{-- Before the closing body tag: --}}
@suiScripts
```

Import individual behaviors such as `@luisrodonccs/simplest-ui/components/drawer`
when the application only needs one Web Component. Do not copy files from the
package `dist` directory into `public/`, and do not use
`asset('vendor/simplest-ui/...')`.

## Usage

Render the components directly in Blade:

```blade
<x-sui::card title="Revenue">
    <x-sui::stat label="Revenue" value="$12,480" hint="+8.2% vs last month" />

    <x-slot:footer>
        <x-sui::button variant="primary">View report</x-sui::button>
    </x-slot:footer>
</x-sui::card>
```

Components render standard `sui-*` markup and forward unknown attributes, so
`wire:model`, `id`, `data-*` and layout classes keep working. Dropdown, popover
and tooltip components render a trigger from their `label` prop; use the raw
`sui-*` markup when you need a custom trigger element.

Layout classes are plain Simplest UI CSS, so they are used directly in Blade:

`ui-app-shell`, `ui-container`, `ui-grid`, `ui-stack`, `ui-cluster`,
`ui-skip-link`.

```blade
<div class="ui-grid ui-grid--auto">
    <x-sui::stat label="Open invoices" value="24" hint="6 due this week" />
    <x-sui::stat label="Active customers" value="318" hint="+12 this month" />
</div>
```

### Embeddable app shell

Use `x-sui::app-shell` inside an existing document. It emits neither document
tags nor asset tags: the host remains responsible for loading compatible
Simplest UI CSS and JavaScript once.

```blade
<x-sui::app-shell title="Accounts" brand="Acme" landmark="main">
    <x-slot:sidebar>
        <x-sui::nav label="Account navigation">
            <x-sui::nav-item href="/accounts" active>Accounts</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>

    Account content
</x-sui::app-shell>
```

The default `landmark="div"` is safe inside an existing `<main>`; use `main`
only when the host does not already provide one. The optional `brand`,
`sidebar`, `controls` and `footer` slots customize the shell. Supply a labeled
navigation element in the sidebar slot; `x-sui::nav` and `x-sui::nav-item`
provide the navigation label and active-page semantics. Set `:sidebar="false"`
to omit it. The `variant="auth"` shell omits the sidebar and topbar and accepts
`logo` and `footer` slots. The `title`, `brand` and `mark` attributes customize
the app variant.

### Full-document layout

`x-sui::layout` wraps the same shell in an HTML document with a skip link and a
single `main` landmark. It derives `lang` and `dir` from the application locale;
the `lang`, `dir` and `theme` attributes can override those values. A `head`
slot accepts document metadata, while a
`scripts` slot accepts additional scripts.

```blade
<x-sui::layout title="Accounts" brand="Acme">
    Account content
</x-sui::layout>
```

For section-based templates, extend `laravel-simplest-ui::layouts.app` and
provide `title`, `content`, and optional `head`, `brand`, `sidebar`, `controls`,
`footer`, or `scripts` sections. The layout also renders the `sui-styles` and
`sui-scripts` stacks for additional assets; avoid loading Simplest UI twice.

## Blade components

| Blade component | Simplest UI primitive |
| --- | --- |
| `x-sui::layout`, `x-sui::app-shell` | Layout |
| `x-sui::button`, `x-sui::badge`, `x-sui::chip`, `x-sui::alert` | CSS |
| `x-sui::spinner`, `x-sui::progress`, `x-sui::skeleton` | CSS |
| `x-sui::card`, `x-sui::empty`, `x-sui::stat`, `x-sui::table` | CSS |
| `x-sui::avatar`, `x-sui::avatar-group` | CSS |
| `x-sui::input`, `x-sui::textarea`, `x-sui::select` | CSS |
| `x-sui::checkbox`, `x-sui::radio`, `x-sui::radio-group`, `x-sui::switch` | CSS |
| `x-sui::nav`, `x-sui::nav-item`, `x-sui::nav-group-title`, `x-sui::topbar` | CSS |
| `x-sui::drawer`, `x-sui::modal` | Web Component |
| `x-sui::dropdown`, `x-sui::popover`, `x-sui::tooltip` | Web Component |
| `x-sui::tabs` + `x-sui::tab` | Web Component |
| `x-sui::accordion` + `x-sui::accordion-item` | Web Component |
| `x-sui::toast` | Web Component |

Table wrappers are keyboard-focusable. A table's `caption` also labels its
scrollable region; pass `aria-label` to override that label.

Form components generate ids, `for`/`aria-describedby`/`aria-invalid` wiring and
help/error text from their props:

```blade
<x-sui::input
    label="Billing email"
    name="billing_email"
    type="email"
    help="We never share it."
    :error="$errors->first('billing_email')"
/>
```

For a package-author focused reference, including the asset contract, see
[README-sui.md](README-sui.md). The workbench demo mentioned there and below is
the copy maintained inside this repository.

## Publishing resources

You may publish all of the package's resources at once:

```bash
php artisan vendor:publish --tag="laravel-simplest-ui"
```

Or publish each resource individually.

### Publishing the configuration file

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-config"
```

### Publishing the views

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-views"
```

Published views go to `resources/views/vendor/laravel-simplest-ui`. Copy a single
component file into its `components` folder to override it; components that are
not present there continue to resolve from the package.

### Publishing the translations

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-lang"
```

### Publishing and running the migrations

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-migrations"
php artisan migrate
```

### Publishing the public assets

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-assets"
```

This publishes the compiled CSS, JavaScript, manifest, upstream licence and
bundled-dependency notices to
`public/vendor/laravel-simplest-ui/build`. See [Asset ownership](#asset-ownership)
for mode selection and upgrades.

## Artisan command

The package ships a placeholder command that verifies the provider booted:

```bash
php artisan laravel-simplest-ui:placeholder
```

## Local development

The package uses [Orchestra Testbench](https://packages.tools/testbench) with a
workbench application at `workbench/`. Vite builds the workbench entrypoints
(`workbench/resources/css/simplest-ui.css` and
`workbench/resources/js/simplest-ui.js`) into the Testbench skeleton
`public/build` directory.

The current development dependency points to a local snapshot at
`../simplest-ui/luisrodonccs-simplest-ui-0.2.1.tgz`. To recreate it, run
`npm pack` in the sibling `simplest-ui` checkout before installing dependencies
here. This tarball is a snapshot: repack and reinstall after upstream changes.
It is not available to a clean checkout or CI unless explicitly supplied; replace
the local dependency and refresh the lockfile with a published version before
expecting independent installs.
The tarball contains the core package and its skill, not the separate
`@luisrodonccs/create-simplest-ui` generator: `npx ...@latest` uses the published
generator unless a local generator package is explicitly selected.

```bash
npm install
npm run build
composer serve
```

`npm run dev` starts the Vite dev server for the workbench entrypoints, with the
`hotFile` pointing at the Testbench skeleton. The demo view lives in
`workbench/resources/views/demo.blade.php` and exercises the layout, the CSS
components and every registered Web Component.

Other useful commands:

```bash
composer build     # build the workbench
composer test      # PHPStan, Pint, type coverage and Pest
composer test:unit # Pest only
composer analyse   # PHPStan only
composer lint      # apply Pint formatting
```

## Testing

```bash
composer test
```

The suite covers the component catalog, the provider registrations and the
workbench demo view, and enforces 100% type coverage.

## Changelog

Please see [CHANGELOG](CHANGELOG.md) for more information on what has changed recently.

## Contributing

Thank you for considering contributing to Laravel Simplest Ui! Please review our [contributing guide](.github/CONTRIBUTING.md) to get started.

## Security Vulnerabilities

Please review [our security policy](.github/SECURITY.md) on how to report security vulnerabilities.

## Credits

- [Luis Alberto Rodríguez Arellano](https://github.com/luisrodonccs)
- [All Contributors](../../contributors)

## License

Laravel Simplest Ui is open-sourced software licensed under the [MIT license](LICENSE.md).
