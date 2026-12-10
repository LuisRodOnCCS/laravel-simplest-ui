<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi;

use InvalidArgumentException;
use RuntimeException;

class LaravelSimplestUi
{
    /**
     * The directory holding the `sui` component catalog.
     *
     * A published copy of the components under
     * `resources/views/vendor/laravel-simplest-ui/components` takes precedence
     * over the package copy so consumers can override single files. Components
     * missing from the published directory fall back to the package catalog.
     */
    public function componentsPath(): string
    {
        $published = resource_path('views/vendor/laravel-simplest-ui/components');

        return is_dir($published) ? $published : dirname(__DIR__).'/resources/views/components';
    }

    /**
     * The layout view consumers should extend, when they use `@extends`.
     */
    public function layout(): string
    {
        return (string) config('laravel-simplest-ui.layout', 'laravel-simplest-ui::layouts.app');
    }

    /**
     * How the host application loads the Simplest UI assets.
     *
     * @return 'host'|'package'
     */
    public function assetMode(): string
    {
        $mode = (string) config('laravel-simplest-ui.assets.mode', 'host');

        if (! in_array($mode, ['host', 'package'], true)) {
            throw new InvalidArgumentException('Invalid Laravel Simplest UI asset mode. Choose host or package.');
        }

        return $mode;
    }

    /**
     * Whether package-rendered links opt into Livewire's SPA navigation.
     *
     * `null` follows `laravel-simplest-ui.navigation.navigate`: `auto` enables
     * the attribute only when Livewire is bound in the container, `always`
     * forces it and `never` disables it. Components pass their own `navigate`
     * prop as the override.
     */
    public function navigatesWithLivewire(?bool $override = null): bool
    {
        if ($override !== null) {
            return $override;
        }

        $mode = config('laravel-simplest-ui.navigation.navigate', 'auto');

        if ($mode === true || $mode === 'always') {
            return true;
        }

        if ($mode === false || $mode === 'never') {
            return false;
        }

        return app()->bound('livewire');
    }

    public function bundledVersion(): string
    {
        $path = dirname(__DIR__).'/public/build/sui.version';

        if (! is_file($path) || ($version = file_get_contents($path)) === false || trim($version) === '') {
            throw new RuntimeException('The bundled Simplest UI version is missing.');
        }

        return trim($version);
    }
}
