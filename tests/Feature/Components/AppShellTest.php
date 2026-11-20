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

    expect($html)->toContain('<header class="ui-app-shell__header"', '>D</span>', 'Dashboard')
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

    expect($html)->toContain('<strong>Custom brand</strong>', 'aria-label="Account navigation"', 'aria-current="page"', 'Settings', 'Footer content', '<main', 'Main content');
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
