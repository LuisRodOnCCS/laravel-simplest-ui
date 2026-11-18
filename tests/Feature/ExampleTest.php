<?php

declare(strict_types=1);

use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi;

it('resolves the singleton', function () {
    expect(app(LaravelSimplestUi::class))->toBeInstanceOf(LaravelSimplestUi::class);
});

it('returns the same instance from the container', function () {
    expect(app(LaravelSimplestUi::class))->toBe(app(LaravelSimplestUi::class));
});

it('merges the package config', function () {
    expect(config('laravel-simplest-ui.placeholder'))->toBe('default');
});

it('loads the package translations', function () {
    expect(trans('laravel-simplest-ui::messages.placeholder'))->toBe('LaravelSimplestUi placeholder translation.');
});

it('loads the package views', function () {
    expect(view()->exists('laravel-simplest-ui::placeholder'))->toBeTrue();
});

it('registers the artisan command', function () {
    $this->artisan('laravel-simplest-ui:placeholder')
        ->expectsOutputToContain('LaravelSimplestUi placeholder command executed.')
        ->assertSuccessful();
});
