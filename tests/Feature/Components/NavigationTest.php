<?php

declare(strict_types=1);

it('renders navigation with a default accessible label', function () {
    $this->blade('<x-sui::nav><x-sui::nav-item href="/">Home</x-sui::nav-item></x-sui::nav>')
        ->assertSee('class="ui-nav"', false)
        ->assertSee('aria-label="Main"', false);
});

it('allows overriding the navigation label', function () {
    $this->blade('<x-sui::nav label="Settings"><x-sui::nav-item href="/">Home</x-sui::nav-item></x-sui::nav>')
        ->assertSee('aria-label="Settings"', false);
});

it('renders active navigation links', function () {
    expect(normalizeHtml((string) $this->blade('<x-sui::nav-item href="/billing" active>Billing</x-sui::nav-item>')))
        ->toContain('<a href="/billing" aria-current="page" class="ui-nav__item ui-nav__item--active">Billing</a>');
});

it('renders disabled navigation links', function () {
    $this->blade('<x-sui::nav-item href="/billing" disabled>Billing</x-sui::nav-item>')
        ->assertSee('aria-disabled="true"', false)
        ->assertSee('tabindex="-1"', false)
        ->assertSee('ui-nav__item--disabled', false);
});

it('renders native disabled navigation actions without a link target', function () {
    $html = (string) $this->blade('<x-sui::nav-item disabled>Action</x-sui::nav-item>');

    expect($html)->toContain('<button', 'type="button"', 'disabled', 'ui-nav__item--disabled')
        ->not->toContain('<a ', 'href=');
});

it('falls back to a button when no href is given', function () {
    expect(normalizeHtml((string) $this->blade('<x-sui::nav-item>Action</x-sui::nav-item>')))
        ->toContain('<button type="button" class="ui-nav__item">Action</button>');
});

it('renders navigation group titles', function () {
    $this->blade('<x-sui::nav-group-title>Workspace</x-sui::nav-group-title>')
        ->assertSee('<p class="ui-nav__group-title">Workspace</p>', false);
});

it('renders a topbar with brand, derived mark and controls', function () {
    $this->blade(<<<'BLADE'
        <x-sui::topbar brand="Dashboard" href="/home">
            <x-slot:controls><button type="button">Profile</button></x-slot:controls>
        </x-sui::topbar>
        BLADE)
        ->assertSee('class="ui-topbar"', false)
        ->assertSee('href="/home"', false)
        ->assertSee('class="ui-topbar__mark"', false)
        ->assertSee('>D</span>', false)
        ->assertSee('Dashboard')
        ->assertSee('class="ui-topbar__controls"', false)
        ->assertSee('Profile');
});

it('supports glass topbars and custom marks', function () {
    $this->blade('<x-sui::topbar brand="Dashboard" mark="S" glass />')
        ->assertSee('class="ui-topbar ui-topbar--glass"', false)
        ->assertSee('>S</span>', false);
});
