# Livewire integration fixture

This isolated development fixture installs Livewire without making it a runtime
dependency of the package. From the repository root:

```bash
composer install --working-dir=tests/Fixtures/Livewire
php tests/Fixtures/Livewire/vendor/bin/phpunit -c tests/Fixtures/Livewire/phpunit.xml
```

Composer resolves a compatible version from the declared ranges. To select a
specific matrix lane in a disposable copy, constrain Laravel, Testbench and
Livewire with `composer require --no-update` before installing.

Verified lanes against Simplest UI 0.4.0, PHP 8.4.27, both asset modes and
Chromium, Firefox and WebKit:

| Laravel / Testbench | Livewire |
| --- | --- |
| 13.44.1 / 11.3.0 | 4.4.10 |
| 13.44.1 / 11.3.0 | 3.8.12 |
| 12.74.0 / 10.12.0 | 4.4.10 |
| 12.74.0 / 10.12.0 | 3.8.12 |

Simplest UI 0.4.0 sets `open = false` when closure is *requested*; the dialog,
focus trap and scroll lock stay active until the exit animation finishes. The
browser probe therefore waits for the closed `dialog` (or `sui-close`) before
asserting focus restoration, and must not rely on `updateComplete` alone.

For the focused browser probe, install the root npm dependencies and
Playwright browsers, then prepare the isolated fixture server:

```bash
npm ci
npx playwright install chromium firefox webkit
cd tests/Fixtures/Livewire
composer dump-autoload --no-scripts
php vendor/bin/testbench package:discover
php vendor/bin/testbench vendor:publish --tag=laravel-simplest-ui-assets --force
php vendor/bin/testbench serve --host=127.0.0.1 --port=8129
```

From another terminal at the repository root, run
`node tests/Fixtures/Livewire/browser.mjs`. Set `SUI_LIVEWIRE_BASE_URL` if the
fixture server uses another address. This uses published package-mode assets;
the testbench public directory and the fixture's cache are disposable test
outputs, not the application's public directory.

Run `node tests/Fixtures/Livewire/lifecycle.mjs` against the same server for
the instrumented Chromium listener check. It performs 20 navigation cycles
between a shell and a page without one, counting the bridge, scroll and
responsive media-query listeners. This checks the observed registrations and
removals in that scenario, not garbage collection or all possible listeners.
Run `node tests/Fixtures/Livewire/tabs.mjs` for the focused dynamic-tab check
in Chromium, Firefox and WebKit, and `node tests/Fixtures/Livewire/guidance.mjs`
for the Livewire tabs guidance modes and the single-active-overlay parent/child
flow that restores the parent tab.

For `host` mode, first run `npm run build` and
`node tests/Fixtures/Livewire/copy-host-build.mjs` at the repository root.
Set `SUI_FIXTURE_ASSET_MODE=host` in both the fixture server's environment and
the browser probe's environment. The copy uses the workbench's Vite entries
as a representative host build, not a separate real application.

The current tests cover a server-side action and validation, browser forms,
drawer and modal updates with `wire:ignore.self` and Livewire event-driven
opening and closing, navigation between two pages,
mobile menu/header reinitialization, programmatic navigation while overlays
are open, collapsed alerts that stay collapsed across navigation, and adding a
tab through a Livewire update. The guidance probe adds client-owned tab
selection with plain, no-request and local-only sync modes, and a parent/child
overlay flow that waits for `sui-close` and restores the remembered tab. They
do not yet validate every Web Component or the complete Laravel/Livewire
compatibility matrix.
