<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

it('does not opt into Livewire navigation without Livewire', function (string $blade): void {
    expect((string) $this->blade($blade))->not->toContain('wire:navigate');
})->with([
    'nav item' => '<x-sui::nav-item href="/account">Account</x-sui::nav-item>',
    'brand' => '<x-sui::brand href="/" label="Acme" />',
]);

it('opts into Livewire navigation when Livewire is bound', function (string $blade): void {
    $this->app->instance('livewire', new stdClass);

    expect((string) $this->blade($blade))->toContain('wire:navigate');
})->with([
    'nav item' => '<x-sui::nav-item href="/account">Account</x-sui::nav-item>',
    'brand' => '<x-sui::brand href="/" label="Acme" />',
]);

it('opts into Livewire navigation on account links when Livewire is bound', function (): void {
    Route::get('/navigation-login', fn (): string => '')->name('navigation.login');
    app('router')->getRoutes()->refreshNameLookups();
    $this->app->instance('livewire', new stdClass);

    $html = (string) $this->blade('<x-sui::account-links :links="[\'Login\' => \'navigation.login\']" />');

    expect($html)->toContain('wire:navigate');
});

it('never adds navigation to a nav item without a link', function (): void {
    $this->app->instance('livewire', new stdClass);

    expect((string) $this->blade('<x-sui::nav-item>Account</x-sui::nav-item>'))
        ->not->toContain('wire:navigate');
});

it('honors the navigate prop over the config', function (): void {
    config(['laravel-simplest-ui.navigation.navigate' => 'never']);

    expect((string) $this->blade('<x-sui::nav-item href="/account" :navigate="true">Account</x-sui::nav-item>'))
        ->toContain('wire:navigate');

    $this->app->instance('livewire', new stdClass);

    expect((string) $this->blade('<x-sui::nav-item href="/account" :navigate="false">Account</x-sui::nav-item>'))
        ->not->toContain('wire:navigate');
});

it('forces navigation with the always mode', function (): void {
    config(['laravel-simplest-ui.navigation.navigate' => 'always']);

    expect((string) $this->blade('<x-sui::brand href="/" label="Acme" />'))
        ->toContain('wire:navigate');
});

it('disables navigation with the never mode', function (): void {
    $this->app->instance('livewire', new stdClass);
    config(['laravel-simplest-ui.navigation.navigate' => 'never']);

    expect((string) $this->blade('<x-sui::nav-item href="/account">Account</x-sui::nav-item>'))
        ->not->toContain('wire:navigate');
});
