<?php

declare(strict_types=1);

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\Vite;
use Illuminate\View\ViewException;
use LaravelSimplestUi\LaravelSimplestUi\Assets;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;

it('renders nothing for an empty host entrypoint list', function () {
    config()->set('laravel-simplest-ui.assets.vite', []);

    expect(trim((string) $this->blade('@suiStyles @suiScripts')))->toBe('');
});

it('rejects an invalid asset mode', function () {
    config()->set('laravel-simplest-ui.assets.mode', 'invalid');

    expect(fn () => app(LaravelSimplestUi::class)->assetMode())
        ->toThrow(InvalidArgumentException::class);
});

it('diagnoses published asset drift without blocking rendering', function () {
    $files = app(Filesystem::class);
    $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-diagnose-'.bin2hex(random_bytes(8));
    $oldPublic = app()->publicPath();
    $build = $directory.'/vendor/laravel-simplest-ui/build';
    $files->ensureDirectoryExists($directory);
    app()->usePublicPath($directory);
    (new LaravelSimplestUiServiceProvider(app()))->boot();

    try {
        $assets = app(Assets::class);
        expect($assets->publishedStatus())->toBe('missing');
        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets'])->assertSuccessful();
        expect($assets->publishedStatus())->toBe('current');

        $manifest = json_decode($files->get($build.'/manifest.json'), true, 512, JSON_THROW_ON_ERROR);
        $css = $manifest['resources/css/simplest-ui.css']['file'];
        $files->put($build.'/'.$css, 'changed');
        expect($assets->publishedStatus())->toBe('outdated');
        config()->set('laravel-simplest-ui.assets.mode', 'package');
        expect((string) $this->blade('@suiStyles @suiScripts'))->toContain($css);

        $files->put($build.'/manifest.json', '{invalid');
        expect($assets->publishedStatus())->toBe('invalid');
        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets', '--force' => true])->assertSuccessful();
        expect($assets->publishedStatus())->toBe('current');
        $files->delete($build.'/'.$manifest['resources/js/simplest-ui.js']['file']);
        expect($assets->publishedStatus())->toBe('invalid');
        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets', '--force' => true])->assertSuccessful();
        $files->put($build.'/assets/old.css', 'old build');
        $manifest['resources/css/simplest-ui.css']['file'] = 'assets/old.css';
        $files->put($build.'/manifest.json', json_encode($manifest, JSON_THROW_ON_ERROR));
        expect($assets->publishedStatus())->toBe('outdated');
    } finally {
        app()->usePublicPath($oldPublic);
        $files->deleteDirectory($directory);
    }
});

it('renders host Vite entries once through the styles directive', function () {
    $files = app(Filesystem::class);
    $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-host-'.bin2hex(random_bytes(8));
    $oldPublic = app()->publicPath();
    $files->ensureDirectoryExists($directory.'/build');
    $files->put($directory.'/build/manifest.json', json_encode([
        'resources/css/app.css' => ['file' => 'assets/app-test.css', 'src' => 'resources/css/app.css', 'isEntry' => true],
        'resources/js/app.js' => ['file' => 'assets/app-test.js', 'src' => 'resources/js/app.js', 'isEntry' => true],
    ], JSON_THROW_ON_ERROR));
    app()->usePublicPath($directory);
    app(Vite::class)->useHotFile($directory.'/hot');
    config()->set('laravel-simplest-ui.assets.vite', ['resources/css/app.css', 'resources/js/app.js']);

    try {
        $html = (string) $this->blade('@suiStyles @suiScripts');

        expect($html)->toContain('app-test.css', 'app-test.js')
            ->and((string) $this->blade('@suiScripts'))->toBe('');
    } finally {
        app()->usePublicPath($oldPublic);
        $files->deleteDirectory($directory);
    }
});

it('ships a manifest, CSS, JavaScript, licence and exact upstream version', function () {
    $build = dirname(__DIR__, 2).'/public/build';
    $manifest = json_decode((string) file_get_contents($build.'/manifest.json'), true, 512, JSON_THROW_ON_ERROR);
    $lock = json_decode((string) file_get_contents(dirname(__DIR__, 2).'/package-lock.json'), true, 512, JSON_THROW_ON_ERROR);

    expect(file_exists($build.'/'.$manifest['resources/css/simplest-ui.css']['file']))->toBeTrue()
        ->and(file_exists($build.'/'.$manifest['resources/js/simplest-ui.js']['file']))->toBeTrue()
        ->and(file_get_contents($build.'/'.$manifest['resources/css/simplest-ui.css']['file']))->not->toContain('@import')
        ->and(file_get_contents($build.'/'.$manifest['resources/js/simplest-ui.js']['file']))->toContain('sui-drawer')
        ->and(file_get_contents($build.'/'.$manifest['resources/js/simplest-ui.js']['file']))->toContain('sui-tag')
        ->and(file_get_contents($build.'/'.$manifest['resources/js/simplest-ui.js']['file']))->toContain('data-sui-navigation-ready')
        ->and(file_get_contents($build.'/'.$manifest['resources/css/simplest-ui.css']['file']))->toContain('sui-mobile-navigation__trigger')
        ->and(file_get_contents($build.'/'.$manifest['resources/css/simplest-ui.css']['file']))->toContain('ui-tag')
        ->and(file_get_contents($build.'/simplest-ui.LICENSE'))->toContain('MIT License')
        ->and(file_get_contents($build.'/THIRD_PARTY_NOTICES.txt'))->toContain('lit-html', '@lit/reactive-element', 'BSD 3-Clause License', 'Google LLC')
        ->and(app(LaravelSimplestUi::class)->bundledVersion())->toBe($lock['packages']['node_modules/@luisrodonccs/simplest-ui']['version']);
});

it('loads and updates published assets without deleting older hashes', function () {
    $files = app(Filesystem::class);
    $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-assets-'.bin2hex(random_bytes(8));
    $oldPublic = app()->publicPath();
    $files->ensureDirectoryExists($directory);
    app()->usePublicPath($directory);
    (new LaravelSimplestUiServiceProvider(app()))->boot();

    try {
        config()->set('laravel-simplest-ui.assets.mode', 'package');
        expect(fn () => (string) $this->blade('@suiStyles'))
            ->toThrow(ViewException::class, 'laravel-simplest-ui-assets');

        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets'])->assertSuccessful();
        $build = $directory.'/vendor/laravel-simplest-ui/build';
        $manifest = file_get_contents($build.'/manifest.json');
        expect(file_get_contents($build.'/THIRD_PARTY_NOTICES.txt'))->toContain('BSD 3-Clause License');
        $html = (string) $this->blade('@suiStyles @suiScripts');

        expect($html)->toContain('<link', '.css', '<script', '.js', 'type="module"');
        $layout = (string) $this->blade('<x-sui::layout>Content</x-sui::layout>');
        expect(substr_count($layout, '<link rel="stylesheet"'))->toBe(1)
            ->and(substr_count($layout, '<script type="module"'))->toBe(1);
        $files->put($build.'/manifest.json', '{"resources/css/simplest-ui.css":{"file":"../outside.css"}}');
        expect(fn () => (string) $this->blade('@suiStyles'))
            ->toThrow(ViewException::class, 'laravel-simplest-ui-assets');
        $files->put($build.'/manifest.json', '{invalid');
        expect(fn () => (string) $this->blade('@suiScripts'))
            ->toThrow(ViewException::class, 'laravel-simplest-ui-assets');
        $files->put($build.'/assets/previous.css', 'old css');
        $files->put($build.'/manifest.json', 'old manifest');

        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets'])->assertSuccessful();
        expect(file_get_contents($build.'/manifest.json'))->toBe('old manifest');

        $this->artisan('vendor:publish', ['--tag' => 'laravel-simplest-ui-assets', '--force' => true])->assertSuccessful();
        expect(file_get_contents($build.'/manifest.json'))->toBe($manifest)
            ->and(file_get_contents($build.'/assets/previous.css'))->toBe('old css');
    } finally {
        app()->usePublicPath($oldPublic);
        $files->deleteDirectory($directory);
    }
});
