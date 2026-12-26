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
- [Compatibility](#compatibility)
- [Installation](#installation)
- [Asset ownership](#asset-ownership)
- [Usage](#usage)
- [Using the layout from another package](#using-the-layout-from-another-package)
- [Package-author reference](README-sui.md)
- [Blade components](#blade-components)
- [Publishing resources](#publishing-resources)
- [Upgrading](#upgrading)
- [Known limitations](#known-limitations)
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
- Node.js and npm only when the host builds Simplest UI assets (`host` mode)

## Compatibility

The Blade catalog targets the Simplest UI version recorded in the committed
build. Read it at runtime without inspecting the build files:

```php
use LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi;

LaravelSimplestUi::bundledVersion(); // e.g. "0.4.1"
```

- **`package` asset mode** always serves that bundled version, so the CSS,
  JavaScript and component markup stay aligned.
- **`host` asset mode** serves the version installed in the host application.
  Install a compatible `@luisrodonccs/simplest-ui` release and keep it aligned
  with `bundledVersion()` when upgrading either side. The package does not
  compare versions at runtime; the repository's build test checks that the
  committed build and development lockfile agree.
- PHP 8.3+ and Laravel 12/13 are supported. Laravel 11 and PHP 8.2 are not.

### Livewire

Blade is the public API and Livewire is optional. The package never loads
Livewire assets: an application that installs Livewire supplies
`@livewireStyles` in the layout's `head` slot and `@livewireScripts` in its
`scripts` slot (or relies on Livewire's own asset injection). Without Livewire
those slots stay empty and the adapter's `livewire:navigated` listener never
fires; the same components work unchanged.

Verified with the local fixture and an installed distribution artifact on PHP
8.4.27, in Chromium, Firefox and WebKit, for `package` and `host` asset modes:

| Laravel / Testbench | Livewire | Result |
| --- | --- | --- |
| 13.44.1 / 11.3.0 | 4.4.10 | Server test and browser flows in both modes |
| 13.44.1 / 11.3.0 | 3.8.12 | Server test and browser flows in both modes |
| 12.74.0 / 10.12.0 | 4.4.10 | Server test and browser flows in both modes |
| 12.74.0 / 10.12.0 | 3.8.12 | Server test and browser flows in both modes |

Those browser flows cover form validation and an action, drawer and modal
open/save/close with `wire:ignore.self`, focus restoration after the exit
animation, Escape, scroll unlock, mobile navigation, floating-header state and
two `wire:navigate` transitions. Listener counts stayed stable across 20
shell/plain navigation cycles, and a tab added through a Livewire update was
selectable in three engines. This is not a claim for every minor release, PHP
8.3, or every possible DOM update.


## Installation

Install the package via Composer:

```bash
composer require luisrodonccs/laravel-simplest-ui
```

The service provider is auto-discovered. It merges the package configuration,
loads the package views and translations, and registers the Blade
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

### Clean Laravel application (host mode)

A new Laravel application with Vite needs the two package entrypoints in its
build. Create them and register them in `vite.config.js`:

```css
/* resources/css/simplest-ui.css */
@import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/css/simplest-ui.css";
```

```js
// resources/js/simplest-ui.js
import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/js/simplest-ui.js";
```

```js
// vite.config.js
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/simplest-ui.css', 'resources/js/simplest-ui.js'],
            refresh: true,
        }),
    ],
});
```

Run `npm run build` once and render pages with `x-sui::layout` (or the
section-based layout); its `@suiStyles` directive emits the Vite tags for those
configured entries. Do not add a second `@vite` call for the same entries.

If the application already has `resources/css/app.css` and `resources/js/app.js`,
import the two package entrypoints there instead and point
`laravel-simplest-ui.assets.vite` at those existing entries, so the document
still loads one stylesheet and one script. If a custom host layout already calls
`@vite`, set `laravel-simplest-ui.assets.vite` to `[]` and keep that layout's
single asset call.

Laravel Boost discovers the package-owned `laravel-simplest-ui-development`
skill from `resources/boost/skills`; use it as the adoption guide in host
applications.

## Asset ownership

Choose **one asset owner per document**. Loading both modes, or loading the same
mode twice, duplicates CSS and re-registers Web Components.

| Mode | Who builds the assets | Node.js in the host | After upgrading |
| --- | --- | --- | --- |
| `host` (default) | The host's Vite build | Yes | Bump `@luisrodonccs/simplest-ui`, rebuild |
| `package` | This package's committed build | No | Republish with `--force` |

- **`host` (default):** the host installs Simplest UI and builds its own Vite
  entrypoints. Configure `laravel-simplest-ui.assets.vite` to match those entries.
- **`package`:** set `laravel-simplest-ui.assets.mode` to `package` in the
  published config, then run:

  ```bash
  php artisan vendor:publish --tag=laravel-simplest-ui-assets
  ```

  This copies the package's precompiled CSS and Web Component JavaScript, so the
  host needs no Node.js toolchain. After upgrading the package, republish with
  `--force` to replace the manifest and add the new hashed files; the previous
  hashed files are retained so open pages keep working.

`x-sui::layout` calls `@suiStyles` and `@suiScripts` automatically.
In `host` mode Laravel's Vite renderer emits both CSS and JavaScript from
`@suiStyles` (module scripts are deferred), and `@suiScripts` emits nothing.
Set `assets.vite = []` when the host layout already emits its own tags; both
directives then render nothing. `x-sui::app-shell` never emits asset tags.

The integrator owns the single-load rule: a component that embeds the shell must
not also include `@suiStyles`, and two packages must not each load Simplest UI.
For a full-page response, exactly one of `sui::layout`, the section layout, or a
custom host layout should render the asset directives.

Import the package entrypoint once from your own Vite configuration. It pulls in
the core tokens and styles plus the package-owned shell, theme and alert assets:

```css
/* resources/css/simplest-ui.css */
@import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/css/simplest-ui.css";
```

```js
// resources/js/simplest-ui.js
import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/js/simplest-ui.js";
```

The package entry imports `@luisrodonccs/simplest-ui`, so keep it in your npm
dependencies. Importing the core pieces directly still works, but then the host
owns `resources/css/app-shell.css`, `resources/js/theme.js` and
`resources/js/alerts.js` and must keep them in sync.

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
<head>
    {{-- ... --}}
    @suiStyles
</head>
<body>
    {{-- ... --}}
    @suiScripts
</body>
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

Boolean props use value semantics: bind booleans when the value is dynamic
(`:disabled="$enabled"`, `:open="$showFilters"`). The package normalizes bound
and string boolean values for its props and wrapper state, so false-like values
do not leave stale `disabled`, `open` or `multiple` classes or attributes. For
native HTML boolean attributes forwarded to plain elements, bind the value when
it is conditional (`:disabled="false"`, `:required="$required"`); a constant
bare attribute means present/true. `wire:navigate` remains a presence contract:
adding it explicitly opts a package link out of automatic Livewire navigation.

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
only when the host does not already provide one. The shell renders the full-width
`ui-app-shell__bar` by default with the brand, so the contextual
`ui-app-shell__header` shows the page title and controls while the sidebar keeps
only navigation. Pass `show-bar="false"` to omit the bar and restore the brand in
the sidebar and header. The `bar`, `brand`, `sidebar`, `controls` and `footer`
slots customize the shell; a custom `bar` slot replaces the default brand. The
bar does not replace the standalone `x-sui::topbar`.
Supply a labeled
navigation element in the sidebar slot; `x-sui::nav` and `x-sui::nav-item`
provide the navigation label and active-page semantics. Set `:sidebar="false"`
to omit it. The `variant="auth"` shell omits the sidebar and topbar and accepts
`logo` and `footer` slots. The `title`, `brand` and `mark` attributes customize
the app variant.

When Livewire is installed, `x-sui::nav-item`, `x-sui::account-links` and
`x-sui::brand` add `wire:navigate` to their links, so package navigation stays in
the SPA and the shell keep its state. Set `navigation.navigate` to `always` or
`never`, or pass `:navigate="false"` to one component, to change it.

Use `header-floating` (the default) on `x-sui::app-shell` or `x-sui::layout` for
the sticky header with the floating scroll effect, which toggles the core
`--scrolled` state as the document scrolls. Pass `header-floating="false"` for a
static header, or `header-sticky` with it off for sticky positioning without the
floating effect. The host-mode adapter JavaScript import described below is
required for the scroll state; package mode includes it. This tracks document
scrolling, not a separately scrolling container. The optional global `bar` is
independent and is not made sticky by these options.

The sidebar defaults to `sidebar-mode="sticky"`: on desktop it remains visible
and a long menu scrolls inside it. Choose `sidebar-mode="scroll"` for the core
flowing sidebar with internal overflow, or `sidebar-mode="static"` for the
unmodified sidebar. These core modifiers are inactive on mobile. If the
application makes a global bar sticky, it owns its height and can set
`--sui-app-shell-top-offset` accordingly.

To opt into responsive sidebar navigation, pass `mobile-navigation` and a
`sidebar` slot to `x-sui::app-shell` or `x-sui::layout`. Below 768px the same
navigation node moves into a `sui-drawer`; on wider screens it returns to the
sidebar. The drawer handles focus trapping, Escape and scroll locking. The
adapter supplies the trigger, close control and breakpoint coordination.
Without the adapter JavaScript, the sidebar remains visible as a fallback.

```blade
<x-sui::layout title="Accounts" mobile-navigation>
    <x-slot:bar><strong>Acme</strong></x-slot:bar>
    <x-slot:sidebar>
        <x-sui::nav label="Account navigation">
            <x-sui::nav-item href="/accounts">Accounts</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>
    Account content
</x-sui::layout>
```

In `package` mode the published package build includes the responsive navigation
CSS and JavaScript. In `host` mode the aggregate package entrypoints above
already import them; if you import the core pieces yourself, add these to the
host Vite entries instead (paths shown relative to entries in `resources/css` and
`resources/js`):

```css
@import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/css/mobile-navigation.css";
```

```js
import "../../vendor/luisrodonccs/laravel-simplest-ui/resources/js/mobile-navigation.js";
```

The host must also register `sui-drawer`, either through the full
`components.js` import or the individual `components/drawer` export. Load
these assets only once. `mobile-navigation` is opt-in; its current breakpoint
is fixed. Override `navigation-label`, `open-navigation-label` and
`close-navigation-label` for the application's locale. The option has no effect
for auth or without a sidebar. Review the layout with the application's content.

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
provide `title`, `content`, and optional `head`, `bar`, `alerts`, `brand`, `logo`,
`sidebar`, `controls`, `footer`, or `scripts` sections. Pass typed options in
the `suiLayout` array:

```blade
@extends('laravel-simplest-ui::layouts.app', ['suiLayout' => [
    'sidebarMode' => 'sticky',
    'mobileNavigation' => true,
    'headerFloating' => true,
    'navigationLabel' => 'Navigation',
    'openNavigationLabel' => 'Open navigation',
    'closeNavigationLabel' => 'Close navigation',
]])
```

The array also accepts `variant`, `brand`, `mark`, `sidebar`, `headerSticky`,
`showBar`, `themeToggle`, `accountLinks`, `alertsCollapsible`, `lang`, `dir` and
`theme`; use actual booleans for boolean options. Defaults match `x-sui::layout`.
The layout also renders the `sui-styles` and `sui-scripts` stacks for additional
assets; avoid loading Simplest UI twice.

## Using the layout from another package

An intermediate Laravel package can require this package and reuse the same
shell. The rule is simple: **one document owner and one asset source per
response.** Decide which layer owns the HTML document, then compose accordingly.

For a condensed component map, layout entrypoint table and asset contract, see
the [package-author reference](README-sui.md).

### The host owns the document

The consumer package returns only the shell body, usually from its own view:

```blade
{{-- consumer-package::dashboard --}}
<x-sui::app-shell title="Reports" :sidebar="$showSidebar">
    <x-slot:sidebar>
        <x-sui::nav label="Report navigation">
            <x-sui::nav-item href="/reports" :active="request()->is('reports')">Overview</x-sui::nav-item>
            <x-sui::nav-item href="/reports/exports">Exports</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>

    <h1>Reports</h1>
</x-sui::app-shell>
```

The host wraps that view in `x-sui::layout`, extends
`laravel-simplest-ui::layouts.app`, or uses its own layout that calls
`@suiStyles` and `@suiScripts` once. `x-sui::app-shell` must not be paired with
asset directives, and its default `landmark="div"` keeps the host's single
`<main>` intact.

### The consumer package owns the document

If the consumer package returns a complete response, it can render
`x-sui::layout` directly. In that case the host layout must not render the
directives again for the same response.

### Integration checklist

1. Add the dependency: `composer require luisrodonccs/laravel-simplest-ui`.
2. Decide whether the host or the consumer package renders the document.
3. Compose `x-sui::app-shell` for embedded content or `x-sui::layout` for a full
   page, never both in the same response.
4. Confirm the rendered HTML has one `<link rel="stylesheet">`, one
   `<script type="module">` and one `<main>`.

The host can change the extendable layout with
`laravel-simplest-ui.layout`, or ignore it and use its own layout around an
embedded `x-sui::app-shell`. Published component overrides apply to both paths
because the `sui` prefix resolves the published directory first.

## Blade components

| Blade component | Simplest UI primitive |
| --- | --- |
| `x-sui::layout`, `x-sui::app-shell` | Layout |
| `x-sui::button`, `x-sui::badge`, `x-sui::chip`, `x-sui::alert` | CSS |
| `x-sui::spinner`, `x-sui::progress`, `x-sui::skeleton` | CSS |
| `x-sui::card`, `x-sui::empty`, `x-sui::stat`, `x-sui::table` | CSS |
| `x-sui::avatar`, `x-sui::avatar-group` | CSS |
| `x-sui::interactive-avatar-group` | Web Component |
| `x-sui::input`, `x-sui::textarea`, `x-sui::select` | CSS |
| `x-sui::fieldset` | CSS |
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

`x-sui::modal` and `x-sui::drawer` remain stackable, but prefer one active
overlay per flow; see [Overlays and nested flows](#overlays-and-nested-flows).

`x-sui::fieldset` and `x-sui::interactive-avatar-group` require Simplest UI
0.4.0 or newer, which ships `ui-fieldset` and `sui-avatar-group`. The existing
`x-sui::avatar-group` remains a static CSS group; use the interactive wrapper
when the group should expand.

```blade
<x-sui::fieldset legend="Notifications">
    <x-sui::checkbox name="updates" label="Product updates" />
</x-sui::fieldset>

<x-sui::interactive-avatar-group label="Project team" show-names>
    <x-sui::avatar initials="AL" aria-label="Ada Lovelace" />
    <x-sui::avatar src="/grace.jpg" alt="Grace Hopper" />
</x-sui::interactive-avatar-group>
```

Provide each direct avatar child with a meaningful `aria-label`, image `alt`,
or text. Import `@luisrodonccs/simplest-ui/components/avatar-group` if using
selective JavaScript imports; the full `components.js` registers it.

### Localization

Package-owned strings ship in English and Spanish and resolve through
`laravel-simplest-ui::components.*`: the skip link, navigation labels, account
region, theme labels, drawer and modal close labels, the spinner label and the
avatar-group label. Pass the matching prop to override any of them.

```blade
<x-sui::layout navigation-label="Menú" theme-toggle>...</x-sui::layout>
```

Other locales fall back to `app.fallback_locale`. To add a language, create
`lang/vendor/laravel-simplest-ui/<locale>/components.php`; publishing the
package translations copies the English and Spanish files.

### Theme

`theme-toggle` on `x-sui::layout` renders `x-sui::theme-toggle` in the header: a
System / Light / Dark segmented control built on `sui-tabs` (`variant="box"`). It
also emits `@suiTheme` before the first paint. The script resolves
`localStorage['sui-theme']`, then `prefers-color-scheme`, then
`config('laravel-simplest-ui.theme')`, and sets `data-theme` on `<html>`.

```blade
{{-- Full document: the layout handles the script and the control --}}
<x-sui::layout theme-toggle>...</x-sui::layout>

{{-- Embedded: place it yourself, once per document --}}
<head>@suiTheme</head>
...
<x-sui::theme-toggle />
```

- **System** stores no key, follows `prefers-color-scheme` and reacts to changes.
- **Light** and **Dark** store `sui-theme=light|dark` and win over the system.
- The control sets `data-theme` and `data-theme-choice` on `<html>`, keeps the
  selected tab across pages and `wire:navigate`, and dispatches
  `sui:theme-change` with `{ theme, choice }`.
- The switch is instant: transitions are disabled for one painted frame
  (`data-sui-theme-switching`), so a translucent header does not fade between
  palettes.

The selected tab is applied before the first paint by a small inline script in
the component, so a stored Light/Dark choice never flashes System. Like
`@suiTheme`, that script needs a nonce under a strict `script-src` policy. Pass
`label` to rename the group (`aria-label`); the tab labels are translated.

### Account links

`x-sui::account-links` renders only the routes that exist, checked with
`app('router')->has()`. Pass `links` or configure them globally; labels pass
through `__()`. Entries can be short label/route pairs, route arrays, or session-aware
entries with a method, guard and visibility condition:

```php
// config/laravel-simplest-ui.php
'account' => [
    'links' => [
        ['label' => 'Staff login', 'route' => 'login', 'guard' => 'web', 'when' => 'guest'],
        ['label' => 'Staff logout', 'route' => 'logout', 'method' => 'post', 'guard' => 'web', 'when' => 'auth'],
        ['label' => 'Contact login', 'route' => 'portal.login', 'guard' => 'contacts', 'when' => 'guest'],
        ['label' => 'Contact logout', 'route' => 'portal.logout', 'method' => 'post', 'guard' => 'contacts', 'when' => 'auth'],
    ],
],
```

| Key | Default | Meaning |
| --- | --- | --- |
| `label` | array key | Text passed through `__()`. |
| `route` | required | Named route to generate the URL. |
| `method` | `GET` | Non-`GET` entries render a POST form with CSRF and method spoofing. |
| `guard` | default guard | Guard checked for `when`. |
| `when` | always | `auth`, `guest` or unset. |

Missing routes, missing guards and unmet conditions skip the entry. GET entries
keep `aria-current` and `wire:navigate` behavior; form entries use full-page
submissions and never receive `wire:navigate`.

```blade
<x-sui::layout account-links>...</x-sui::layout>

{{-- or compose it yourself --}}
<x-sui::account-links :links="['Profile' => 'profile', 'Logout' => ['route' => 'logout', 'method' => 'post']]" />
```

Enable it with the layout's `account-links` option, or place the component in the
`controls` slot. It renders nothing when no configured route exists.

### Brand

`x-sui::brand` renders the standard brand link for the bar or a header. It takes
an image, a label, an initial or a slot:

```blade
<x-sui::brand href="/" src="/logo.svg" alt="Acme" label="Acme" />
<x-sui::brand href="/" label="Acme" />
<x-sui::brand href="/"><img src="/mark.svg" alt="Acme"></x-sui::brand>
```

When neither `src` nor a slot is given it renders the initial in
`ui-topbar__mark`. Place it in the shell's `brand` slot.

The Simplest UI logo is an internal, theme-safe SVG
(`resources/views/partials/brand-logo.blade.php`): the wordmark uses
`currentColor`, the icon gradient uses the primary/secondary tokens and the size
follows `--sui-brand-height`. A mark-only version is available as
`brand-mark` with `--sui-brand-mark-size`. Use your own assets for your
application; the package logo is only its own identity.

### Footer

`x-sui::layout` wraps its `footer` slot in `x-sui::footer`, which adds padding, a
top border and a `ui-grid ui-grid--auto` for your blocks. Pass the columns
directly; the grid collapses to one column below 768px:

```blade
<x-slot:footer>
    <div class="ui-stack">
        <strong>Acme</strong>
        <span>Since 2024</span>
    </div>
    <div class="ui-stack">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
    </div>
    <span>© {{ date('Y') }} Acme</span>
</x-slot:footer>
```

Use `:bordered="false"` for a footer without the top border; the auth variant
does this automatically. The styles ship in `resources/css/app-shell.css`, which
the package CSS entrypoint imports.

### Alerts, toasts and shell banners

- `x-sui::alert` is in-flow, persistent content for the region it describes: a
  validation summary or a section notice. Place it where the user is looking,
  not at the top of an unrelated long page.
- `x-sui::toast` (or `SuiToast.show`) reports the result of an action. The core
  renders it in the top layer, so it is visible regardless of scroll.
- The layout's `alerts` slot renders application-wide banners as the first block
  of the main content, below the header, once per page. The region is a
  `ui-grid--auto`, so several alerts sit side by side from 768px up and stack
  below it:

```blade
<x-slot:alerts>
    <x-sui::alert variant="warning" title="Maintenance">Tonight from 22:00.</x-sui::alert>
    <x-sui::alert variant="info" title="Billing">Your trial ends in 3 days.</x-sui::alert>
</x-slot:alerts>
```

Render one alert per item when the banners come from data:

```blade
<x-slot:alerts>
    @foreach ($notices as $notice)
        <x-sui::alert :variant="$notice['variant']" :title="$notice['title']">
            {{ $notice['body'] }}
        </x-sui::alert>
    @endforeach
</x-slot:alerts>
```

The region collapses from a control above the grid, so people can reclaim the
space without losing the way back. The choice is stored in
`localStorage['sui-alerts']`, applied before the first paint and kept across
pages, `wire:navigate` and Livewire morphs; `aria-expanded` follows the state.
Hidden alerts are hidden for that browser until someone shows them again, so keep
urgent feedback in a toast.

Pass `:alerts-collapsible="false"` when a banner must stay visible (cookie or
legal notices):

```blade
<x-sui::layout :alerts-collapsible="false">
```

In `@extends` templates, set `alertsCollapsible` in the `suiLayout` array. The
pre-paint inline script needs a nonce under a strict CSP, like `@suiTheme`.

For session flash, render a toast where the layout loads its scripts:

```blade
@if (session('status'))
    <x-sui::toast :title="session('status')" variant="success" :duration="4000" />
@endif
```

### Tabs with Livewire

`sui-tabs` owns the active tab and applies visibility to its panels. In a
Livewire component, avoid triggering a request just to record the selected tab:
a plain `$wire.set()` roundtrip can morph the tabs while the Web Component is
mid-selection, and panels can disappear.

Keep selection client-owned and sync a server property without a request when
the value is needed for context restoration:

```blade
<div
    wire:key="modal-tabs"
    x-on:sui-change="$wire.set('activeTab', $event.detail.value, false)"
>
    <x-sui::tabs
        wire:key="modal-tabs-host"
        wire:ignore.self
        :value="$activeTab"
    >
        <x-sui::tab
            wire:key="details-tab"
            wire:ignore.self
            name="details"
            label="Details"
            :hidden="$activeTab !== 'details'"
        >
            ...
        </x-sui::tab>
        <x-sui::tab
            wire:key="activity-tab"
            wire:ignore.self
            name="activity"
            label="Activity"
            :hidden="$activeTab !== 'activity'"
        >
            ...
        </x-sui::tab>
    </x-sui::tabs>
</div>
```

- Use server `value` only when mounting or reopening the surface; let
  `sui-tabs` own selection while it is open.
- Keep `wire:ignore.self` on the host and panels, use stable `wire:key` values,
  and render inactive panel `hidden` attributes from the server so Livewire
  morphs cannot remove the Web Component's panel references.
- Keep `x-on:sui-change` on a stable wrapper. Use `$wire.set('activeTab',
  $event.detail.value, false)` when the property is needed without a request; a
  plain `$wire.set()` performs a morph and is intentionally not the default.
- If a lazy-loading request is required, avoid morphing the `sui-tabs` host
  during the response or re-apply selection after the morph. Do not use a tab
  switch as a content-fetching mechanism by itself.

### Overlays and nested flows

Simplest UI supports stacked overlays, but prefer **one active overlay per
flow**. Native top-layer dialogs make nested flows fragile: focus, scroll lock
and restoration become harder to reason about, and `SUI-AUDIT-020` still affects
stacked Escape handling in Firefox.

When a flow needs a second overlay:

1. Remember the parent context (active tab, selected record, scroll or return
   target).
2. Close the parent overlay and wait for `sui-close` before opening the child.
3. When the child closes or is cancelled, reopen the parent and restore the
   remembered context.
4. After a successful mutation, reopen the parent with updated data or fall
   back to a known-safe list/tab. Prefer inline detail inside the current
   overlay instead of a third overlay, and make password confirmation the only
   active overlay.

Keep flash ownership on the surface that triggered the action: page-level flash
for page actions and overlay-local flash for actions inside a modal or drawer.
Do not move the same message between regions or duplicate its live region. Use
`x-sui::toast` / `SuiToast.show()` for transient feedback that should outlive a
closing overlay.

```php
public function requestDelete(string $clientId): void
{
    $this->rememberClientModalContext(); // tab, selected record, scroll/return target
    $this->dispatch('sui:overlay-close', id: 'client-modal');
    $this->pendingChild = 'confirm-delete';
    $this->pendingClient = $clientId;
}
```

Open the child only from the parent's `sui-close` handler, not in the same
server response that requests closure; keep overlay markup mounted until the
close event completes.

Table wrappers are keyboard-focusable. A table's `caption` also labels its
scrollable region; pass `aria-label` or `aria-labelledby` to name the region
when there is no caption. These attributes name the wrapper, not the table; use
a caption to name the table itself.

Form components generate ids, `for`/`aria-describedby`/`aria-invalid` wiring and
help/error text from their props. Supplied `aria-describedby` references are
preserved and combined with generated help and error references:

```blade
<x-sui::input
    label="Billing email"
    name="billing_email"
    type="email"
    help="We never share it."
    :error="$errors->first('billing_email')"
/>
```

Provide visible labels for inputs, textareas and selects, and use a labeled
`x-sui::radio-group` to group related radios. Give initials avatars an
accessible name (for example, `role="img" aria-label="Jane Doe"`), or hide
them with `aria-hidden="true"` when adjacent text already names the person.
Image avatars need appropriate `alt` text; use empty alt for decorative images.

An `x-sui::nav-item` with both `href` and `disabled` retains its link target
and only adds disabled styling, `aria-disabled` and `tabindex="-1"`. These
attributes do **not** prevent pointer activation or navigation. Do not rely on
this combination to disable a destination; omit the link or otherwise prevent
activation in the consuming application. An item without `href` is a native
button and uses the HTML `disabled` attribute.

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
not present there continue to resolve from the package. For example, to change
only the button:

```text
resources/views/vendor/laravel-simplest-ui/components/button.blade.php
```

The `sui` prefix always resolves the published directory first, then the package
catalog, so partial overrides do not require republishing the whole catalog.
There is no unprefixed `x-sui-*` alias to avoid; use `x-sui::*` everywhere.

To use a different layout with `@extends`, publish the config and point
`laravel-simplest-ui.layout` at your own view:

```php
'layout' => 'app',
```

### Publishing the translations

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-lang"
```

The package ships English and Spanish. Publishing copies both; add another
locale under `lang/vendor/laravel-simplest-ui/<locale>/components.php`.

### Publishing the public assets

```bash
php artisan vendor:publish --tag="laravel-simplest-ui-assets"
```

This publishes the compiled CSS, JavaScript, manifest, upstream licence and
bundled-dependency notices to
`public/vendor/laravel-simplest-ui/build`. Keep the published directory in the
deployed artifact and republish it on every upgrade. Do not mix published files
with a host Vite build for the same document. See
[Asset ownership](#asset-ownership) for mode selection and upgrades.

## Upgrading

Upgrade the Composer package and its front-end counterpart together:

```bash
composer update luisrodonccs/laravel-simplest-ui
```

- In `host` mode, also update `@luisrodonccs/simplest-ui` to a compatible release
  and rebuild the host assets.
- In `package` mode, republish the assets with `--force` and redeploy the
  published directory:

  ```bash
  php artisan vendor:publish --tag=laravel-simplest-ui-assets --force
  ```

- Check `LaravelSimplestUi::bundledVersion()` against the npm version in `host`
  mode, and review [UPGRADING.md](UPGRADING.md) for breaking changes.

To explicitly diagnose the published `package` assets, for example in a
deployment check, use:

```php
use LaravelSimplestUi\LaravelSimplestUi\Assets;

$status = app(Assets::class)->publishedStatus();
// current, missing, invalid, or outdated
```

The check compares the published manifest entries and CSS/JS file contents to
the installed package build. `missing` means the published manifest is absent;
`invalid` means the manifest or a referenced file is invalid or missing;
`outdated` means a valid entry or its contents differs. Run
`php artisan vendor:publish --tag=laravel-simplest-ui-assets --force` for a
non-current publication. This is an explicit, non-blocking diagnostic: normal
rendering does not run it or detect version drift, and it does not inspect a
host application's npm assets. Existing missing/invalid asset errors still apply.

## Known limitations

- **RTL:** `x-sui::layout` derives `dir` from the locale (or accepts `dir`), but
  Simplest UI does not ship complete RTL styles. Verify components in your own
  RTL locales rather than assuming full support.
- **CSP:** `x-sui::progress` sets a percentage with an inline `style` attribute.
  A strict `style-src` policy needs a nonce/hash or a custom progress markup that
  uses an allowed alternative. Web Components are loaded as module scripts, so
  `script-src` must allow the chosen asset source. `@suiTheme` emits a small
  inline script to apply the theme before paint; a strict `script-src` needs a
  nonce for it, or omit `theme-toggle` and set the theme yourself. The theme
  control also emits an inline script to preselect the stored choice; it needs
  the same nonce.
- **Livewire:** components forward unknown attributes, including `wire:model` and
  `wire:navigate`. Keep the single asset load when using `wire:navigate`, and
  ensure scripts added through `@stack('sui-scripts')` are navigation-safe.
  The adapter reinitializes responsive navigation and floating headers after
  `livewire:navigated`; it also reasserts the client-owned `<html>` state
  (`data-theme`, `data-theme-choice`, `data-sui-alerts`) before paint, because
  `wire:navigate` copies the attributes of the fetched document. Only focused
  integration cases have been verified, not the complete
  Livewire/component compatibility matrix.
  When a Livewire component renders a `sui-drawer` or `sui-modal` that manages
  its own `open` property, use `wire:ignore.self` on the wrapper if Livewire
  updates its children. This prevents Livewire from resetting the element's
  attributes while allowing child updates; it also means Livewire cannot update
  that element's own attributes. Control opening and closing through the Web
  Component API instead. The adapter also accepts bubbling browser events from
  Livewire actions:

  ```php
  $this->dispatch('sui:overlay-open', id: 'customer-drawer');
  $this->dispatch('sui:overlay-close', id: 'customer-drawer');
  ```

  Dispatch the close event only after successful validation. The bridge acts on
  an existing, registered `sui-drawer` or `sui-modal` with that exact ID; missing,
  invalid or other elements are ignored. It uses the core `open` property and
  `close()` method. Events must bubble to `document` (do not use Livewire's
  `self()` dispatch). In `host` mode import the adapter's
  `resources/js/mobile-navigation.js` and register the relevant Web Components;
  `package` mode includes the bridge. Verify focus restoration for the
  application's opener.
- **Asset duplication:** the package cannot detect a second Simplest UI load
  caused by another package or a custom layout. Verify one stylesheet and one
  module script per document in integration tests.
- **Overlay Escape in Firefox:** in Simplest UI 0.4.0 and 0.4.1, after a page
  has opened and closed a drawer and a modal once, Escape may stop closing a
  stacked overlay in Firefox. The topmost overlay remains open and its scroll
  lock stays held. Explicit close controls work. Tracked as `SUI-AUDIT-020` in
  [`audits/UPSTREAM-ISSUES.md`](audits/UPSTREAM-ISSUES.md) until upstream fixes
  it.

## Local development

The package uses [Orchestra Testbench](https://packages.tools/testbench) with a
workbench application at `workbench/`. Vite builds the workbench entrypoints
(`workbench/resources/css/simplest-ui.css` and
`workbench/resources/js/simplest-ui.js`) into the Testbench skeleton
`public/build` directory.

The development dependency is pinned to the published
`@luisrodonccs/simplest-ui` 0.4.1 release. The separate
`@luisrodonccs/create-simplest-ui` generator is not needed to build this package.

```bash
npm install
npm run build
composer serve
```

`npm run dev` starts the Vite dev server for the workbench entrypoints, with the
`hotFile` pointing at the Testbench skeleton. The workbench serves two entry
points: `/` renders `workbench/resources/views/layout-preview.blade.php`, a
minimal consumer-style page built on `x-sui::layout`, `/demo` renders
`workbench/resources/views/demo.blade.php`, which exercises the CSS components
and every registered Web Component, and `/demo/nested-flow` renders the
single-active-overlay flow that remembers the parent tab and restores it after
the child closes. The navigation links them.

Set `SUI_WORKBENCH_LOCALE` to inspect the workbench in another shipped locale,
for example `SUI_WORKBENCH_LOCALE=es composer serve`; without it the workbench
uses English.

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

The suite covers the component catalog, the provider registrations, the
workbench demo and a fake intermediate package that exercises both asset modes,
published overrides and the embedded shell. It enforces 100% type coverage.

For the browser regression suite, install the Node dependencies and Playwright
browsers, build the workbench assets, and serve the workbench in another terminal:

```bash
npm ci
npx playwright install chromium firefox webkit
npm run build
composer serve
```

Then run `npm run test:browser`. The suite expects the workbench at
`http://127.0.0.1:8127` by default; set `SUI_BROWSER_BASE_URL` if it is served
elsewhere (for example, `SUI_BROWSER_BASE_URL=http://127.0.0.1:8000 npm run
test:browser` in a POSIX shell). On Linux, Playwright may also require system packages; install them
with `npx playwright install-deps chromium firefox webkit`.
It exercises the workbench's host assets in Chromium, Firefox and WebKit; it
does not test published package-mode assets or replace screen-reader testing.

## Testing your integration

Livewire 3.8 and 4.4 are both maintained, and the adapter supports both. Each
layer owns its own matrix:

- **This package** proves its adapter, components, directives and assets on
  Livewire 3.8/4.4, Laravel 12/13, both asset modes and three engines. The
  isolated fixture in `tests/Fixtures/Livewire` is the evidence; see
  [`.github/workflows/livewire.yml`](.github/workflows/livewire.yml).
- **Consumers** prove their own views on the lanes they declare.

If your package or host app declares `^3.8 || ^4.4`, run your suite on both. Do
not claim both lanes without testing both; narrow the constraint instead.

Local, per lane:

```bash
composer require --no-update livewire/livewire:3.8.*
composer update --prefer-dist --no-interaction
composer test
# repeat with 4.4.*
```

Or call the reusable workflow from your CI:

```yaml
jobs:
  livewire:
    strategy:
      fail-fast: false
      matrix:
        livewire: ['3.8.*', '4.4.*']
        laravel: ['12.*', '13.*']
    uses: luisrodonccs/laravel-simplest-ui/.github/workflows/livewire-matrix.yml@main
    with:
      livewire: ${{ matrix.livewire }}
      laravel: ${{ matrix.laravel }}
      test-command: composer test
```

The integration contract to assert:

- one `<html>` and one `<main>` per response;
- one Simplest UI stylesheet and one script per document;
- the package body view emits no document tags and no assets;
- theme tabs and collapsed alerts survive `wire:navigate`.

The Boost skill ships a fuller reference with Pest and Playwright templates in
`resources/boost/skills/laravel-simplest-ui-development/references/testing.md`.

## Changelog

Please see [CHANGELOG](CHANGELOG.md) for more information on what has changed recently.

## Contributing

Thank you for considering contributing to Laravel Simplest Ui! Please review our [contributing guide](.github/CONTRIBUTING.md) to get started.

## Security Vulnerabilities

Please review [our security policy](.github/SECURITY.md) on how to report security vulnerabilities.

## Credits

- [Luis Alberto Rodríguez Arellano](https://github.com/luisrodonccs)
- [All Contributors](https://github.com/LuisRodOnCCS/laravel-simplest-ui/graphs/contributors)

## License

Laravel Simplest Ui is open-sourced software licensed under the [MIT license](LICENSE.md).
