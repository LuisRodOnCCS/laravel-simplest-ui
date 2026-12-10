<?php

declare(strict_types=1);

use Illuminate\View\ViewException;

it('renders an embeddable app shell without document tags or assets', function () {
    $html = (string) $this->blade('<x-sui::app-shell title="Dashboard" brand="Acme">Content</x-sui::app-shell>');

    expect($html)->toContain('ui-app-shell', 'Dashboard', 'Acme', 'Content', '<div class="ui-app-shell__main"')
        ->not->toContain('<html', '<head', '<body', '<main', '<link', '<script', 'ui-skip-link');
});

it('uses a dedicated shell header without combining topbar and shell header on the same element', function () {
    $html = (string) $this->blade('<x-sui::app-shell title="Dashboard" mark="D">Content</x-sui::app-shell>');

    expect($html)->toContain('class="ui-app-shell__header ui-app-shell__header--sticky ui-app-shell__header--floating"', '>D</span>', 'Dashboard')
        ->not->toContain('class="ui-app-shell__header ui-topbar"', 'class="ui-topbar ui-app-shell__header"');
});

it('renders sidebar navigation, controls and footer slots', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell brand="Acme" title="Dashboard" landmark="main">
            <x-slot:brand><strong>Custom brand</strong></x-slot:brand>
            <x-slot:sidebar>
                <x-sui::nav label="Account navigation">
                    <x-sui::nav-item href="/account" active>Account</x-sui::nav-item>
                </x-sui::nav>
            </x-slot:sidebar>
            <x-slot:controls><button>Settings</button></x-slot:controls>
            <x-slot:footer>Footer content</x-slot:footer>
            Main content
        </x-sui::app-shell>
        BLADE);

    expect($html)->toContain('<strong>Custom brand</strong>', 'aria-label="Account navigation"', 'aria-current="page"', 'Settings', 'Footer content', '<main', 'Main content', 'ui-app-shell__footer', 'ui-grid ui-grid--auto');
});

it('hides the sidebar when disabled', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell :sidebar="false">
            <x-slot:sidebar>Hidden navigation</x-slot:sidebar>
            Content
        </x-sui::app-shell>
        BLADE);

    expect($html)->not->toContain('<aside', 'Hidden navigation')
        ->toContain('Content', 'ui-container');
});

it('supports mutually exclusive sidebar modes', function (string $attribute, string $expected, string $absent) {
    $html = (string) $this->blade('<x-sui::app-shell '.$attribute.'>Content</x-sui::app-shell>');

    expect($html)->toContain($expected)->not->toContain($absent);
})->with([
    ['', 'ui-app-shell__sidebar--sticky', 'ui-app-shell__sidebar--scroll'],
    ['sidebar-mode="scroll"', 'ui-app-shell__sidebar--scroll', 'ui-app-shell__sidebar--sticky'],
    ['sidebar-mode="static"', 'ui-app-shell__sidebar', 'ui-app-shell__sidebar--sticky'],
]);

it('rejects an unsupported sidebar mode', function () {
    expect(fn () => $this->blade('<x-sui::app-shell sidebar-mode="other" />'))
        ->toThrow(ViewException::class, 'The sidebar mode must be sticky, scroll or static.');
});

it('forwards root attributes and uses the brand initial for the mark', function () {
    $html = (string) $this->blade('<x-sui::app-shell title="Dashboard" brand="Acme" id="embedded" class="custom-shell">Content</x-sui::app-shell>');

    expect($html)->toContain('id="embedded"', 'custom-shell', '>A</span>');
});

it('renders the auth variant without app navigation or header', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell variant="auth">
            <x-slot:logo>Sign in logo</x-slot:logo>
            <x-slot:sidebar>Hidden navigation</x-slot:sidebar>
            <x-slot:footer>Auth footer</x-slot:footer>
            Login form
        </x-sui::app-shell>
        BLADE);

    expect($html)->toContain('Sign in logo', 'Auth footer', 'Login form')
        ->not->toContain('<aside', '<header', 'Hidden navigation', '<html', '<body', '<script');
});

it('rejects unsupported variants and landmarks', function (string $attribute, string $message) {
    expect(fn () => $this->blade('<x-sui::app-shell '.$attribute.'>Content</x-sui::app-shell>'))
        ->toThrow(ViewException::class, $message);
})->with([
    ['variant="unknown"', 'The app shell variant must be app or auth.'],
    ['landmark="section"', 'The app shell landmark must be main or div.'],
]);

it('renders a separate optional global bar and one responsive navigation tree', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell title="Page" mobile-navigation>
            <x-slot:bar>Global controls</x-slot:bar>
            <x-slot:sidebar><nav aria-label="Primary">Navigation content</nav></x-slot:sidebar>
            Content
        </x-sui::app-shell>
        BLADE);

    expect($html)->toContain('ui-app-shell__bar', 'Global controls', 'ui-app-shell__header', 'Page',
        'data-sui-mobile-navigation', 'data-sui-navigation-trigger', 'sui-drawer', 'hide-close-button')
        ->and(substr_count($html, 'Navigation content'))->toBe(1);
});

it('does not render mobile navigation without a sidebar', function () {
    $html = (string) $this->blade('<x-sui::app-shell mobile-navigation :sidebar="false">Content</x-sui::app-shell>');

    expect($html)->not->toContain('data-sui-mobile-navigation', 'data-sui-navigation-trigger', '<sui-drawer');
});

it('uses unique navigation ids in multiple embedded shells', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell mobile-navigation><x-slot:sidebar>First</x-slot:sidebar></x-sui::app-shell>
        <x-sui::app-shell mobile-navigation><x-slot:sidebar>Second</x-slot:sidebar></x-sui::app-shell>
        BLADE);

    preg_match_all('/aria-controls="(sui-navigation-[a-z0-9]+)"/', $html, $matches);

    expect($matches[1])->toHaveCount(2)
        ->and($matches[1][0])->not->toBe($matches[1][1])
        ->and($html)->toContain('id="'.$matches[1][0].'"', 'id="'.$matches[1][1].'"');
});

it('allows localized navigation labels', function () {
    $this->withoutVite();

    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout mobile-navigation navigation-label="Menú" open-navigation-label="Abrir menú" close-navigation-label="Cerrar menú">
            <x-slot:sidebar>Navigation</x-slot:sidebar>
        </x-sui::layout>
        BLADE);

    expect($html)->toContain('label="Menú"', 'aria-label="Abrir menú"', 'aria-label="Cerrar menú"');
});

it('floats the header by default without altering the global bar', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell>
            <x-slot:bar>Global bar</x-slot:bar>
            Content
        </x-sui::app-shell>
        BLADE);

    expect($html)->toContain('ui-app-shell__header--sticky', 'ui-app-shell__header--floating',
        'data-sui-floating-header', 'ui-app-shell__bar')
        ->not->toContain('ui-app-shell__header--scrolled');
});

it('opts out of the floating header', function () {
    $html = (string) $this->blade('<x-sui::app-shell header-floating="false">Content</x-sui::app-shell>');

    expect($html)
        ->not->toContain('ui-app-shell__header--floating', 'ui-app-shell__header--sticky', 'data-sui-floating-header');
});

it('supports a sticky header without the floating scroll effect', function () {
    $html = (string) $this->blade('<x-sui::app-shell header-floating="false" header-sticky>Content</x-sui::app-shell>');

    expect($html)->toContain('ui-app-shell__header--sticky')
        ->not->toContain('ui-app-shell__header--floating', 'data-sui-floating-header');
});

it('renders accessible svg icons for both mobile navigation controls', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::app-shell mobile-navigation><x-slot:sidebar>Navigation</x-slot:sidebar></x-sui::app-shell>
        BLADE);

    expect($html)->toContain('M4 6h16M4 12h16M4 18h16', 'M5 5l14 14M19 5L5 19')
        ->and(substr_count($html, '<svg aria-hidden="true"'))->toBe(2);
});
