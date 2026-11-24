<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi;

use Illuminate\Foundation\Vite;
use RuntimeException;

class Assets
{
    /**
     * Compare the published CSS and JS with the installed package build.
     *
     * @return 'current'|'missing'|'invalid'|'outdated'
     */
    public function publishedStatus(): string
    {
        $published = public_path('vendor/laravel-simplest-ui/build');
        $bundled = dirname(__DIR__).'/public/build';
        $manifestPath = $published.'/manifest.json';

        if (! is_file($manifestPath)) {
            return 'missing';
        }

        $publishedManifest = json_decode((string) file_get_contents($manifestPath), true);

        if (! is_array($publishedManifest)) {
            return 'invalid';
        }
        $bundledManifest = is_file($bundled.'/manifest.json')
            ? json_decode((string) file_get_contents($bundled.'/manifest.json'), true)
            : null;

        if (! is_array($bundledManifest)) {
            throw new RuntimeException('The bundled Laravel Simplest UI manifest is missing or invalid.');
        }

        foreach (['css', 'js'] as $extension) {
            $key = 'resources/'.$extension.'/simplest-ui.'.$extension;
            $file = $publishedManifest[$key]['file'] ?? null;
            $bundledFile = $bundledManifest[$key]['file'] ?? null;

            if (! is_string($file) || ! preg_match('~^assets/[A-Za-z0-9_-]+\.'.$extension.'$~', $file) || ! is_file($published.'/'.$file)) {
                return 'invalid';
            }

            if (! is_string($bundledFile) || ! preg_match('~^assets/[A-Za-z0-9_-]+\.'.$extension.'$~', $bundledFile) || ! is_file($bundled.'/'.$bundledFile)) {
                throw new RuntimeException('The bundled Laravel Simplest UI assets are missing or invalid.');
            }

            if ($file !== $bundledFile || hash_file('sha256', $published.'/'.$file) !== hash_file('sha256', $bundled.'/'.$bundledFile)) {
                return 'outdated';
            }
        }

        return 'current';
    }

    public function styles(): string
    {
        if (app(LaravelSimplestUi::class)->assetMode() === 'host') {
            /** @var array<int, string> $entries */
            $entries = config('laravel-simplest-ui.assets.vite', []);

            return $entries === [] ? '' : (string) app(Vite::class)($entries);
        }

        return '<link rel="stylesheet" href="'.e(asset('vendor/laravel-simplest-ui/build/'.$this->file('css'))).'">';
    }

    public function scripts(): string
    {
        if (app(LaravelSimplestUi::class)->assetMode() === 'host') {
            return '';
        }

        return '<script type="module" src="'.e(asset('vendor/laravel-simplest-ui/build/'.$this->file('js'))).'"></script>';
    }

    private function file(string $extension): string
    {
        $directory = public_path('vendor/laravel-simplest-ui/build');
        $manifestPath = $directory.'/manifest.json';
        $manifest = is_file($manifestPath) ? json_decode((string) file_get_contents($manifestPath), true) : null;
        $entry = is_array($manifest) ? ($manifest['resources/'.$extension.'/simplest-ui.'.$extension] ?? null) : null;
        $file = is_array($entry) ? ($entry['file'] ?? null) : null;

        if (! is_string($file)
            || ! preg_match('~^assets/[A-Za-z0-9_-]+\.'.$extension.'$~', $file)
            || ! is_file($directory.'/'.$file)) {
            throw new RuntimeException('Laravel Simplest UI assets are missing or invalid. Publish them with php artisan vendor:publish --tag=laravel-simplest-ui-assets.');
        }

        return $file;
    }
}
