<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi;

it('resolves the singleton', function () {
    expect(app(LaravelSimplestUi::class))->toBeInstanceOf(LaravelSimplestUi::class);
});

it('returns the same instance from the container', function () {
    expect(app(LaravelSimplestUi::class))->toBe(app(LaravelSimplestUi::class));
});

it('does not ship the scaffold placeholder view', function () {
    expect(view()->exists('laravel-simplest-ui::placeholder'))->toBeFalse();
});

it('does not register the scaffold placeholder route', function () {
    expect(Route::has('laravel-simplest-ui.placeholder'))->toBeFalse();
});

it('does not register the scaffold placeholder command', function () {
    expect(class_exists('LaravelSimplestUi\\LaravelSimplestUi\\Console\\Commands\\LaravelSimplestUiCommand'))
        ->toBeFalse();
});

it('does not ship scaffold migrations or route files', function () {
    $root = dirname(__DIR__, 2);

    expect(is_dir($root.'/database/migrations'))->toBeFalse()
        ->and(file_exists($root.'/routes/laravel-simplest-ui.php'))->toBeFalse();
});
