<?php

declare(strict_types=1);

beforeEach(function () {
    $this->withoutVite();
});

it('renders a brand link from an image and a label', function () {
    $this->blade('<x-sui::brand src="/logo.svg" alt="Acme" label="Acme" />')
        ->assertSee('<a href="/" class="ui-topbar__brand">', false)
        ->assertSee('src="/logo.svg"', false)
        ->assertSee('alt="Acme"', false)
        ->assertSee('<span>Acme</span>', false);
});

it('renders a brand link from its slot', function () {
    $this->blade('<x-sui::brand href="/home"><strong>Custom</strong></x-sui::brand>')
        ->assertSee('href="/home"', false)
        ->assertSee('<strong>Custom</strong>', false);
});

it('falls back to an initial mark and the application name', function () {
    config()->set('app.name', 'Acme');

    $this->blade('<x-sui::brand />')
        ->assertSee('<span class="ui-topbar__mark" aria-hidden="true">A</span>', false);
});

it('renders the package logo as a theme-safe svg', function () {
    $html = view('laravel-simplest-ui::partials.brand-logo')->render();

    expect($html)
        ->toContain('role="img"')
        ->toContain('<title>Laravel Simplest UI</title>')
        ->toContain('fill="currentColor"')
        ->toContain('var(--sui-color-primary, #6366f1)')
        ->toContain('url(#sui-brand-')
        ->not->toContain('<style', 'cls-', 'Capa_2');
});

it('renders the mark-only logo for compact spaces', function () {
    $html = view('laravel-simplest-ui::partials.brand-mark')->render();

    expect($html)
        ->toContain('viewBox="0 0 83.49 83.49"')
        ->toContain('sui-brand-mark')
        ->not->toContain('<text');
});
