<?php

declare(strict_types=1);

beforeEach(function () {
    $this->withoutVite();
});

it('renders a document with a linked main landmark and customizable slots', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout title="Accounts" brand="Acme" theme="dark" lang="es" dir="ltr">
            <x-slot:head><meta name="custom-head" content="yes"></x-slot:head>
            <x-slot:sidebar><x-sui::nav label="Accounts"><x-sui::nav-item href="/accounts" active>Accounts</x-sui::nav-item></x-sui::nav></x-slot:sidebar>
            <x-slot:controls><button>Settings</button></x-slot:controls>
            <x-slot:scripts><script src="/custom.js"></script></x-slot:scripts>
            Page content
        </x-sui::layout>
        BLADE);

    expect($html)->toContain('<html lang="es" dir="ltr" data-theme="dark">', '<title>Accounts</title>',
        'custom-head', 'href="#sui-main-content" tabindex="0"', '<main', 'id="sui-main-content"', 'tabindex="-1"',
        'aria-label="Accounts"', 'aria-current="page"', 'Settings', 'Page content', '/custom.js')
        ->and(substr_count($html, '<main'))->toBe(1);
});

it('renders the app shell bar with the brand by default', function () {
    $html = (string) $this->blade('<x-sui::layout title="Accounts" brand="Acme">Content</x-sui::layout>');

    expect($html)
        ->toContain('class="ui-app-shell__bar"')
        ->toContain('>Acme</span>')
        ->not->toContain('class="ui-app-shell__brand"')
        ->toContain('<span class="ui-topbar__brand">Accounts</span>');
});

it('can disable the app shell bar and restore the previous composition', function () {
    $html = (string) $this->blade('<x-sui::layout title="Accounts" brand="Acme" :show-bar="false">Content</x-sui::layout>');

    expect($html)
        ->not->toContain('ui-app-shell__bar')
        ->toContain('class="ui-app-shell__brand"')
        ->toContain('<a class="ui-topbar__brand" href="/">');
});

it('lets a custom bar slot replace the default brand', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout title="Accounts" brand="Acme">
            <x-slot:bar><strong>Workspace</strong></x-slot:bar>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('class="ui-app-shell__bar"')
        ->toContain('<strong>Workspace</strong>')
        ->not->toContain('<span>Acme</span>');
});

it('renders the footer inside the padded shell component', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout>
            <x-slot:footer>Footer content</x-slot:footer>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-app-shell__footer')
        ->toContain('ui-grid ui-grid--auto')
        ->toContain('Footer content')
        ->not->toContain('ui-app-shell__footer--plain');
});

it('renders the auth footer without a border', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout variant="auth">
            <x-slot:footer>Footer content</x-slot:footer>
            Sign in
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-app-shell__footer--plain')
        ->toContain('Footer content');
});

it('renders shell-wide alerts at the top of the main content', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout>
            <x-slot:alerts><x-sui::alert variant="warning" title="Maintenance">Tonight</x-sui::alert></x-slot:alerts>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-app-shell__alerts')
        ->toContain('ui-grid ui-grid--auto ui-app-shell__alerts-panel')
        ->toContain('Tonight')
        ->and(strpos($html, 'ui-app-shell__main'))->toBeLessThan((int) strpos($html, 'ui-app-shell__alerts'))
        ->and(strpos($html, 'ui-app-shell__alerts'))->toBeLessThan((int) strpos($html, 'Content'));
});

it('renders the alerts collapse control and its pre-paint state script', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout>
            <x-slot:alerts><x-sui::alert variant="info" title="Deploy">Queued</x-sui::alert></x-slot:alerts>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('data-sui-alerts-toggle')
        ->toContain('aria-expanded="true"')
        ->toContain('aria-controls="sui-alerts-')
        ->toContain('data-sui-alerts-label="hide"', 'data-sui-alerts-label="show"')
        ->toContain('Hide alerts', 'Show alerts')
        ->toContain("localStorage.getItem('sui-alerts')")
        ->toContain('data-sui-alerts-collapsible');
});

it('omits the alerts collapse control when the region is locked', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout :alerts-collapsible="false">
            <x-slot:alerts><x-sui::alert variant="danger" title="Legal">Cannot hide</x-sui::alert></x-slot:alerts>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-app-shell__alerts-panel')
        ->toContain('Cannot hide')
        ->not->toContain('data-sui-alerts-toggle')
        ->not->toContain('data-sui-alerts-collapsible')
        ->not->toContain("localStorage.getItem('sui-alerts')");
});

it('lays out several alerts as grid items', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout>
            <x-slot:alerts>
                <x-sui::alert variant="info" title="Deploy">Queued</x-sui::alert>
                <x-sui::alert variant="warning" title="Maintenance">Tonight</x-sui::alert>
            </x-slot:alerts>
            Content
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-grid ui-grid--auto ui-app-shell__alerts-panel')
        ->toContain('Queued', 'Tonight')
        ->and(substr_count($html, 'class="ui-alert '))->toBe(2);
});

it('lays out auth alerts with the same grid and control', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout variant="auth">
            <x-slot:alerts><x-sui::alert variant="danger" title="Blocked">Contact support</x-sui::alert></x-slot:alerts>
            Sign in
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('ui-grid ui-grid--auto ui-app-shell__alerts-panel')
        ->toContain('data-sui-alerts-toggle')
        ->toContain('Contact support');
});

it('omits the alerts region when no slot is passed', function () {
    $html = (string) $this->blade('<x-sui::layout>Content</x-sui::layout>');

    expect($html)->not->toContain('ui-app-shell__alerts');
});

it('derives language and direction from the application locale', function () {
    app()->setLocale('ar_SA');

    $html = (string) $this->blade('<x-sui::layout>Content</x-sui::layout>');

    expect($html)->toContain('lang="ar-SA"', 'dir="rtl"');
});

it('renders the auth layout without the app sidebar or topbar', function () {
    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout variant="auth">
            <x-slot:logo>Logo</x-slot:logo>
            Sign in
        </x-sui::layout>
        BLADE);

    expect($html)->toContain('Logo', 'Sign in', '<main', 'href="#sui-main-content"')
        ->not->toContain('<aside', '<header');
});

it('supports the extends and sections layout', function () {
    $html = (string) $this->blade(<<<'BLADE'
        @extends('laravel-simplest-ui::layouts.app')
        @section('title', 'Section title')
        @section('sidebar')
            <x-sui::nav label="Sections"><x-sui::nav-item href="/" active>Home</x-sui::nav-item></x-sui::nav>
        @endsection
        @section('content')
            Section content
        @endsection
        BLADE);

    expect($html)->toContain('<title>Section title</title>', 'aria-label="Sections"', 'aria-current="page"', 'Section content', 'id="sui-main-content"')
        ->and(substr_count($html, '<main'))->toBe(1);
});

it('forwards typed options through the section layout', function () {
    $html = (string) $this->blade(<<<'BLADE'
        @extends('laravel-simplest-ui::layouts.app', ['suiLayout' => [
            'brand' => 'Workspace', 'mark' => 'W', 'lang' => 'es', 'dir' => 'ltr',
            'theme' => 'dark', 'sidebarMode' => 'scroll', 'mobileNavigation' => true,
            'headerFloating' => true, 'navigationLabel' => 'Menú',
            'openNavigationLabel' => 'Abrir', 'closeNavigationLabel' => 'Cerrar',
        ]])
        @section('title', 'Panel')
        @section('sidebar')
            <nav>Navigation</nav>
        @endsection
        @section('content')
            Content
        @endsection
        BLADE);

    expect($html)->toContain('lang="es" dir="ltr" data-theme="dark"', 'Workspace',
        'ui-app-shell__sidebar--scroll', 'ui-app-shell__header--floating',
        'data-sui-mobile-navigation', 'label="Menú"', 'aria-label="Abrir"', 'aria-label="Cerrar"');
});

it('supports the auth variant and logo in the section layout', function () {
    $html = (string) $this->blade(<<<'BLADE'
        @extends('laravel-simplest-ui::layouts.app', ['suiLayout' => ['variant' => 'auth', 'sidebar' => false]])
        @section('logo')
            Logo
        @endsection
        @section('content')
            Sign in
        @endsection
        BLADE);

    expect($html)->toContain('Logo', 'Sign in')->not->toContain('<aside', '<header');
});

it('renders host asset stacks once in the document', function () {
    $html = (string) $this->blade(<<<'BLADE'
        @push('sui-styles')
            <link rel="stylesheet" href="/app.css">
        @endpush
        @push('sui-scripts')
            <script src="/app.js"></script>
        @endpush
        <x-sui::layout>Content</x-sui::layout>
        BLADE);

    expect(substr_count($html, '/app.css'))->toBe(1)
        ->and(substr_count($html, '/app.js'))->toBe(1)
        ->and(strpos($html, '/app.css'))->toBeLessThan(strpos($html, '</head>'))
        ->and(strpos($html, '/app.js'))->toBeLessThan(strpos($html, '</body>'));
});
