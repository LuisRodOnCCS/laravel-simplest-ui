<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Route;

beforeEach(function () {
    $this->withoutVite();
});

function shippedComponents(string $locale): array
{
    /** @var array<string, array<string, string>> $translations */
    $translations = require dirname(__DIR__, 3)."/lang/{$locale}/components.php";

    return $translations;
}

it('defines the same translation keys for every shipped locale', function () {
    $english = shippedComponents('en');
    $spanish = shippedComponents('es');

    expect(array_keys($spanish))->toBe(array_keys($english));

    foreach ($english as $group => $keys) {
        expect(array_keys($spanish[$group]))->toBe(array_keys($keys));
    }
});

it('renders package-owned strings in Spanish', function () {
    app()->setLocale('es');

    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::layout mobile-navigation>
            <x-slot:sidebar><nav aria-label="Ejemplo"><a href="/">Inicio</a></nav></x-slot:sidebar>
            <x-sui::spinner />
            <x-sui::drawer label="Filtros" />
            <x-sui::modal label="Confirmar" />
            <x-sui::interactive-avatar-group />
        </x-sui::layout>
        BLADE);

    expect($html)
        ->toContain('Saltar al contenido')
        ->toContain('aria-label="Abrir navegación"')
        ->toContain('aria-label="Cerrar navegación"')
        ->toContain('aria-label="Cargando"')
        ->toContain('close-label="Cerrar panel"')
        ->toContain('close-label="Cerrar diálogo"')
        ->toContain('label="Miembros del equipo"');
});

it('falls back to the application fallback locale for other locales', function () {
    config()->set('app.fallback_locale', 'en');
    app()->setLocale('fr');

    $html = (string) $this->blade('<x-sui::spinner />');

    expect($html)->toContain('aria-label="Loading"');
});

it('lets callers override translated defaults', function () {
    app()->setLocale('es');

    $html = (string) $this->blade('<x-sui::spinner label="Cargando datos" /><x-sui::drawer label="Filtros" close-label="Cerrar filtros" />');

    expect($html)
        ->toContain('aria-label="Cargando datos"')
        ->toContain('close-label="Cerrar filtros"');
});

it('renders account links only for routes that exist', function () {
    Route::get('/login', fn () => '')->name('login');
    Route::get('/register', fn () => '')->name('register');
    app('router')->getRoutes()->refreshNameLookups();

    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::account-links :links="['Login' => 'login', 'Register' => 'register', 'Missing' => 'missing']" />
        BLADE);

    expect($html)
        ->toContain('aria-label="Account"')
        ->toContain('href="'.url('/login').'"')
        ->toContain('>Login</a>')
        ->toContain('>Register</a>')
        ->not->toContain('Missing');
});

it('renders nothing when no account route exists', function () {
    $html = (string) $this->blade('<x-sui::account-links :links="[\'Login\' => \'missing\']" />');

    expect(trim($html))->toBe('');
});

it('reads account links from configuration and translates the region', function () {
    Route::get('/login', fn () => '')->name('login');
    app('router')->getRoutes()->refreshNameLookups();
    config()->set('laravel-simplest-ui.account.links', ['Login' => 'login']);
    app()->setLocale('es');

    $html = (string) $this->blade('<x-sui::layout account-links>Content</x-sui::layout>');

    expect($html)
        ->toContain('aria-label="Cuenta"')
        ->toContain('href="'.url('/login').'"');
});

it('emits the pre-paint theme script only when the control is enabled', function () {
    $without = (string) $this->blade('<x-sui::layout>Content</x-sui::layout>');

    expect($without)->not->toContain('sui-theme');

    $with = (string) $this->blade('<x-sui::layout theme-toggle>Content</x-sui::layout>');

    expect($with)
        ->toContain('data-sui-theme-tabs')
        ->toContain('localStorage.getItem("sui-theme")')
        ->toContain('prefers-color-scheme: dark');
});

it('renders the theme tabs with the system choice selected', function () {
    $html = (string) $this->blade('<x-sui::theme-toggle />');

    expect($html)
        ->toContain('variant="box"')
        ->toContain('value="system"')
        ->toContain('aria-label="Theme"')
        ->toContain('data-tab="system"', 'data-tab="light"', 'data-tab="dark"')
        ->toContain('label="System"', 'label="Light"', 'label="Dark"')
        ->toContain("localStorage.getItem('sui-theme')");
});

it('translates the theme control', function () {
    app()->setLocale('es');

    $html = (string) $this->blade('<x-sui::theme-toggle />');

    expect($html)
        ->toContain('aria-label="Tema"')
        ->toContain('label="Sistema"', 'label="Claro"', 'label="Oscuro"');
});

it('marks the current account link on a matched route', function () {
    Route::get('/current-account', fn () => Blade::render(
        '<x-sui::account-links :links="[\'Current\' => \'current\', \'Other\' => \'other\']" />',
    ))->name('current');
    Route::get('/other-account', fn () => '')->name('other');
    app('router')->getRoutes()->refreshNameLookups();

    $response = $this->get('/current-account');

    $response->assertOk();

    expect($response->getContent())
        ->toContain('aria-current="page"')
        ->toContain('>Current</a>')
        ->toContain('>Other</a>');
});
