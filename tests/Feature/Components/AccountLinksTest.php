<?php

declare(strict_types=1);

use Illuminate\Foundation\Auth\User;
use Illuminate\Support\Facades\Route;

beforeEach(function () {
    config()->set('auth.providers.users', [
        'driver' => 'eloquent',
        'model' => User::class,
    ]);
    config()->set('auth.guards.staff', [
        'driver' => 'session',
        'provider' => 'users',
    ]);
    config()->set('auth.guards.contacts', [
        'driver' => 'session',
        'provider' => 'users',
    ]);
});

it('keeps legacy account link formats and skips missing routes', function () {
    Route::get('/login-legacy', fn (): string => '')->name('account-legacy.login');
    Route::get('/profile-legacy', fn (): string => '')->name('account-legacy.profile');
    app('router')->getRoutes()->refreshNameLookups();

    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::account-links :links="[
            'Login' => 'account-legacy.login',
            'Profile' => ['route' => 'account-legacy.profile'],
            'Missing' => 'account-legacy.missing',
        ]" />
        BLADE);

    expect($html)
        ->toContain('aria-label="Account"')
        ->toContain('href="'.url('/login-legacy').'"')
        ->toContain('href="'.url('/profile-legacy').'"')
        ->toContain('>Login</a>', '>Profile</a>')
        ->not->toContain('Missing');
});

it('evaluates guard and visibility conditions independently', function () {
    Route::get('/staff-login', fn (): string => '')->name('account-staff.login');
    Route::post('/staff-logout', fn (): string => '')->name('account-staff.logout');
    Route::get('/contact-login', fn (): string => '')->name('account-contact.login');
    Route::post('/contact-logout', fn (): string => '')->name('account-contact.logout');
    app('router')->getRoutes()->refreshNameLookups();

    $links = [
        ['label' => 'Staff login', 'route' => 'account-staff.login', 'guard' => 'staff', 'when' => 'guest'],
        ['label' => 'Staff logout', 'route' => 'account-staff.logout', 'method' => 'post', 'guard' => 'staff', 'when' => 'auth'],
        ['label' => 'Contact login', 'route' => 'account-contact.login', 'guard' => 'contacts', 'when' => 'guest'],
        ['label' => 'Contact logout', 'route' => 'account-contact.logout', 'method' => 'post', 'guard' => 'contacts', 'when' => 'auth'],
    ];
    $template = '<x-sui::account-links :links="$links" />';

    $guest = (string) $this->blade($template, ['links' => $links]);
    expect($guest)
        ->toContain('Staff login', 'Contact login')
        ->not->toContain('Staff logout', 'Contact logout', '<form');

    auth('staff')->setUser(new User);
    $staff = (string) $this->blade($template, ['links' => $links]);
    expect($staff)
        ->toContain('Staff logout', 'Contact login')
        ->not->toContain('Staff login', 'Contact logout')
        ->and(substr_count($staff, '<form'))->toBe(1);

    auth('contacts')->setUser(new User);
    $both = (string) $this->blade($template, ['links' => $links]);
    expect($both)
        ->toContain('Staff logout', 'Contact logout')
        ->not->toContain('Staff login', 'Contact login')
        ->and(substr_count($both, '<form'))->toBe(2);
});

it('renders POST forms with CSRF and spoofed methods without Livewire navigation', function () {
    $this->app->instance('livewire', new stdClass);
    Route::get('/profile-form', fn (): string => '')->name('account-form.profile');
    Route::post('/logout-form', fn (): string => '')->name('account-form.logout');
    Route::delete('/delete-form', fn (): string => '')->name('account-form.delete');
    app('router')->getRoutes()->refreshNameLookups();

    $links = [
        ['label' => 'Profile', 'route' => 'account-form.profile'],
        ['label' => 'Logout', 'route' => 'account-form.logout', 'method' => 'post'],
        ['label' => 'Delete account', 'route' => 'account-form.delete', 'method' => 'delete'],
    ];
    $html = (string) $this->blade('<x-sui::account-links :links="$links" />', ['links' => $links]);

    expect($html)
        ->toContain('<nav class="ui-cluster" aria-label="Account">')
        ->toContain('href="'.url('/profile-form').'"')
        ->toContain('wire:navigate')
        ->toContain('action="'.url('/logout-form').'"')
        ->toContain('action="'.url('/delete-form').'"')
        ->toContain('name="_token"')
        ->toContain('name="_method" value="DELETE"')
        ->and(substr_count($html, 'wire:navigate'))->toBe(1)
        ->and(substr_count($html, '<form'))->toBe(2)
        ->and(substr_count($html, '<button type="submit"'))->toBe(2);

    expect($html)
        ->toMatch('/<form method="POST" action="'.preg_quote(url('/logout-form'), '/').'">.*?name="_token".*?Logout/s');

    preg_match('/<form[^>]*'.preg_quote(url('/logout-form'), '/').'[^>]*>(.*?)<\/form>/s', $html, $logoutForm);
    expect($logoutForm[1] ?? '')->toContain('name="_token"')->not->toContain('name="_method"');
});

it('skips entries whose configured guard is invalid', function () {
    Route::get('/invalid-guard', fn (): string => '')->name('account-invalid.guard');
    app('router')->getRoutes()->refreshNameLookups();

    $html = (string) $this->blade(<<<'BLADE'
        <x-sui::account-links :links="[
            ['label' => 'Broken', 'route' => 'account-invalid.guard', 'guard' => 'missing', 'when' => 'auth'],
        ]" />
        BLADE);

    expect(trim($html))->toBe('');
});
