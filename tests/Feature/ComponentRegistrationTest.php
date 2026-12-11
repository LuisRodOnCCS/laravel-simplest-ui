<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Blade;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;

function normalizePath(string $path): string
{
    return str_replace('\\', '/', $path);
}

function suiComponentPaths(): array
{
    return array_values(array_filter(
        Blade::getAnonymousComponentPaths(),
        fn (array $path): bool => ($path['prefix'] ?? null) === 'sui',
    ));
}

it('registers the component catalog under the sui prefix', function () {
    expect(suiComponentPaths())->toHaveCount(1);

    $this->blade('<x-sui::button>Save</x-sui::button>')
        ->assertSee('<button type="button" class="ui-button">', false)
        ->assertSee('Save');
});

it('does not register the unprefixed legacy component name', function () {
    expect(fn () => $this->blade('<x-sui-button>Save</x-sui-button>'))
        ->toThrow(InvalidArgumentException::class);
});

it('registers the component path only once when booted twice', function () {
    $this->blade('<x-sui::button>Save</x-sui::button>');

    (new LaravelSimplestUiServiceProvider(app()))->boot();
    (new LaravelSimplestUiServiceProvider(app()))->boot();

    expect(suiComponentPaths())->toHaveCount(1);
});

it('exposes the package component path when nothing is published', function () {
    $basePath = app()->basePath();

    try {
        $app = app();
        $app->setBasePath(sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-no-publish-'.bin2hex(random_bytes(8)));

        expect(normalizePath(app(LaravelSimplestUi::class)->componentsPath()))
            ->toBe(normalizePath(dirname(__DIR__, 2).'/resources/views/components'));
    } finally {
        app()->setBasePath($basePath);
    }
});

it('prefers published components over the package copy', function () {
    $basePath = app()->basePath();
    $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-published-'.bin2hex(random_bytes(8));
    $published = $directory.DIRECTORY_SEPARATOR.'resources'.DIRECTORY_SEPARATOR.'views'.DIRECTORY_SEPARATOR.'vendor'.DIRECTORY_SEPARATOR.'laravel-simplest-ui'.DIRECTORY_SEPARATOR.'components';

    try {
        mkdir($published, 0777, true);
        app()->setBasePath($directory);

        expect(normalizePath(app(LaravelSimplestUi::class)->componentsPath()))
            ->toBe(normalizePath($published));
    } finally {
        app()->setBasePath($basePath);

        if (is_dir($directory)) {
            $files = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($directory, FilesystemIterator::SKIP_DOTS),
                RecursiveIteratorIterator::CHILD_FIRST,
            );

            foreach ($files as $file) {
                $file->isDir() ? rmdir($file->getPathname()) : unlink($file->getPathname());
            }

            rmdir($directory);
        }
    }
});

it('exposes the configured layout and asset mode', function () {
    $package = app(LaravelSimplestUi::class);

    expect($package->layout())->toBe('laravel-simplest-ui::layouts.app')
        ->and($package->assetMode())->toBe('host');

    config()->set('laravel-simplest-ui.layout', 'app.layout');
    config()->set('laravel-simplest-ui.assets.mode', 'package');

    expect($package->layout())->toBe('app.layout')
        ->and($package->assetMode())->toBe('package');
});

it('rejects an unknown asset mode', function () {
    config()->set('laravel-simplest-ui.assets.mode', 'bogus');

    expect(fn () => app(LaravelSimplestUi::class)->assetMode())->toThrow(InvalidArgumentException::class);
});
