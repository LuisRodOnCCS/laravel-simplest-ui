# Testing the integration

This reference separates the two matrices and gives copy-paste templates.

## Responsibility

| Layer | Owns | Proves |
| --- | --- | --- |
| `laravel-simplest-ui` | Its adapter, Blade components, assets and directives | Every supported Livewire lane still renders and behaves |
| Consumer (package or host app) | Its own components and its declared range | Its UI works on each lane it claims |

The adapter does not run consumer suites. Consumers do not re-test the adapter's
internals; they test their own views on the declared lanes.

## Adapter matrix

Livewire 3.8 and 4.4 are both supported. The adapter matrix runs the isolated
fixture in `tests/Fixtures/Livewire`:

```bash
cd tests/Fixtures/Livewire
composer install
php vendor/bin/testbench package:discover
php vendor/bin/testbench vendor:publish --tag=laravel-simplest-ui-assets --force
php vendor/bin/testbench serve --host=127.0.0.1 --port=8129
```

From the repository root, in another terminal:

```bash
node tests/Fixtures/Livewire/browser.mjs
node tests/Fixtures/Livewire/lifecycle.mjs
```

Select a lane by constraining Livewire before installing:

```bash
composer require --no-update livewire/livewire:3.8.12
composer update livewire/livewire --with-dependencies
```

CI: `.github/workflows/livewire.yml` runs the fixture lanes, and
`.github/workflows/livewire-matrix.yml` is reusable by consumers.

## Consumer lane recipe

Local, per lane:

```bash
cp composer.lock /tmp/composer.lock.backup
composer require --no-update livewire/livewire:3.8.*
composer update --prefer-dist --no-interaction
composer test
cp /tmp/composer.lock.backup composer.lock
```

Repeat with `4.4.*`. Never claim both lanes without running both; if the cost is
too high, narrow the constraint to the tested lane.

Reusable workflow caller:

```yaml
name: livewire
on: [push, pull_request]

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

## Pest: body view contract

A package body view must not own the document or the assets.

```php
it('renders the body without owning the document or assets', function (): void {
    $html = view('acme::panel', ['items' => []])->render();

    expect($html)
        ->not->toContain('<html')
        ->not->toContain('<link rel="stylesheet"')
        ->not->toContain('vendor/laravel-simplest-ui/build')
        ->and(substr_count($html, '<main'))->toBe(1);
});
```

## Pest: host embedding

The host document is the only document and loads the assets once.

```php
it('renders one document with a single asset load', function (): void {
    $html = view('host.page', ['items' => []])->render();

    expect($html)
        ->and(substr_count($html, '<html'))->toBe(1)
        ->and(substr_count($html, '<main'))->toBe(1)
        ->and(substr_count($html, 'simplest-ui-'))->toBeLessThanOrEqual(2);
});
```

## Playwright: SPA state

The shell state must survive `wire:navigate` without a full reload.

```js
await page.evaluate(() => { window.__spaMarker = 'kept'; });
await page.getByRole('link', { name: 'Second' }).click();
await page.waitForURL('**/second');
assert.equal(await page.evaluate(() => window.__spaMarker), 'kept');

// Theme and collapsed alerts are client-owned <html> state.
assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
```

## Playwright: Livewire tabs and overlay flows

For `sui-tabs` inside a Livewire surface, test selection after a switch and after
a separate Livewire action while a non-default tab is active. Assert exactly one
panel is visible and the selected tab matches the visible panel; exercise the
host/panel `wire:ignore.self`, stable `wire:key` and server `hidden` pattern, and
check reopening restores the server-requested tab.

For overlay flows, test parent open, parent close, child open, child close and
parent restoration with the saved tab/selection. Wait for `sui-close` (or the
closed dialog) before asserting restoration, and verify no overlay markup is
removed before the close completes.

## Boolean attribute regressions

When adding or editing a component with boolean props or native boolean
attributes, cover the value contract, not only attribute presence:

```php
it('clears disabled state for false bindings', function (): void {
    $html = (string) $this->blade('<x-sui::checkbox label="Access" :disabled="$disabled" />', ['disabled' => false]);

    expect($html)
        ->not->toContain('ui-checkbox--disabled')
        ->not->toMatch('/<input[^>]*\sdisabled(?:\s|=|>)/');
});
```

Test false, true and string equivalents (`false`/`"false"`, `true`/`"true"`,
`1`/`0`, `on`/`off`, `yes`/`no`) where the component consumes the value, plus
the static bare attribute. For wrapper state, assert both the native attribute
and the component class; for pass-through HTML attributes, use bound booleans
and assert that false is omitted. Keep presence contracts such as
`wire:navigate` covered separately.

## Checklist

- One `<html>` per response; the package body view has none.
- One Simplest UI stylesheet and one script per document.
- Livewire loaded once (`@livewireStyles`/`@livewireScripts`).
- One `<main>` in the document.
- Theme tabs and collapsed alerts survive `wire:navigate`.
- The lane's Livewire version is the one the consumer declares.

## Livewire 3 vs 4

The adapter relies on stable surface only: `wire:navigate`, the
`livewire:navigated` DOM event and Blade/HTML attributes. It does not call
Livewire PHP APIs. Livewire 4 adds single-file components, the Blaze engine and
a `Livewire::visit()` testing API; 3.8 remains the maintenance line. Test the
consumer's own components on each lane; the adapter's behavior is covered by the
fixture.
