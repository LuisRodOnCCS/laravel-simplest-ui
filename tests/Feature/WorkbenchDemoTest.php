<?php

declare(strict_types=1);

it('renders the workbench demo view', function () {
    $this->withoutVite();

    $rendered = view()
        ->file(__DIR__.'/../../workbench/resources/views/demo.blade.php')
        ->render();

    expect($rendered)
        ->toContain('Package workbench')
        ->toContain('ui-app-shell')
        ->toContain('<sui-drawer')
        ->toContain('<sui-modal')
        ->toContain('<sui-tag', 'variant="success"')
        ->toContain('data-open="filters"')
        ->toContain('href="/demo/auth/sign-in"', 'href="/demo/auth/register"', 'href="/demo/no-sidebar"')
        ->toContain('ui-table-wrap', 'href="#sui-main-content"', 'id="sui-main-content"')
        ->toContain('ui-app-shell__alerts', 'Shell-level alert')
        ->and(substr_count($rendered, '<html'))->toBe(1)
        ->and(substr_count($rendered, '<main'))->toBe(1);
});

it('renders the auth workbench examples with navigation back to the demo', function (string $view, string $heading) {
    $this->withoutVite();
    $rendered = view()->file(__DIR__.'/../../workbench/resources/views/'.$view.'.blade.php')->render();

    expect($rendered)->toContain($heading, 'href="/demo"', 'href="#sui-main-content"', 'id="sui-main-content"')
        ->not->toContain('ui-app-shell__sidebar', '<header')
        ->and(substr_count($rendered, '<main'))->toBe(1);
})->with([
    ['auth-sign-in', 'Sign in'],
    ['auth-register', 'Create account'],
]);

it('renders the no-sidebar workbench example', function () {
    $this->withoutVite();
    $rendered = view()->file(__DIR__.'/../../workbench/resources/views/no-sidebar.blade.php')->render();

    expect($rendered)->toContain('No sidebar', 'href="/demo"', 'ui-app-shell__header')
        ->not->toContain('ui-app-shell__sidebar')
        ->and(substr_count($rendered, '<main'))->toBe(1);
});

it('renders the minimal consumer layout preview at the workbench root', function () {
    $this->withoutVite();

    $rendered = view()->file(__DIR__.'/../../workbench/resources/views/layout-preview.blade.php')->render();

    expect($rendered)
        ->toContain('This is the shared layout')
        ->toContain('Three steps to a page')
        ->toContain('ui-app-shell', 'ui-skip-link')
        ->toContain('ui-app-shell__bar')
        ->toContain('sui-brand-logo')
        ->toContain('ui-app-shell__footer')
        ->toContain('data-sui-theme-tabs')
        ->toContain('href="/demo"')
        ->toContain('href="/demo/nested-flow"')
        ->and(substr_count($rendered, '<html'))->toBe(1)
        ->and(substr_count($rendered, '<main'))->toBe(1);

    expect($rendered)->not->toContain('<sui-drawer', 'data-open="filters"', 'ui-table-wrap');
});

it('renders the single-overlay workbench example', function () {
    $this->withoutVite();

    $rendered = view()->file(__DIR__.'/../../workbench/resources/views/nested-flow.blade.php')->render();

    expect($rendered)
        ->toContain('data-overlay-flow')
        ->toContain('data-flow-open="flow-client"')
        ->toContain('id="flow-client"')
        ->toContain('id="flow-confirm"')
        ->toContain('data-flow-tabs')
        ->toContain('data-flow-child="flow-confirm"')
        ->toContain('data-flow-cancel', 'data-flow-confirm')
        ->and(substr_count($rendered, '<html'))->toBe(1)
        ->and(substr_count($rendered, '<main'))->toBe(1);
});
