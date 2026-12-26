<?php

declare(strict_types=1);

namespace LivewireFixture;

use Illuminate\Support\ServiceProvider;
use Livewire\Livewire;

class FixtureServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        config()->set('app.key', 'base64:'.base64_encode(str_repeat('a', 32)));
        config()->set('cache.default', 'array');
        config()->set('laravel-simplest-ui.assets.mode', getenv('SUI_FIXTURE_ASSET_MODE') ?: 'package');
        config()->set('laravel-simplest-ui.assets.vite', [
            'workbench/resources/css/simplest-ui.css',
            'workbench/resources/js/simplest-ui.js',
        ]);
        Livewire::component('fixture-form', FixtureForm::class);
        Livewire::component('fixture-overlay', FixtureOverlay::class);
        Livewire::component('fixture-tabs', FixtureTabs::class);
        Livewire::component('fixture-flow', FixtureFlow::class);
        $this->loadViewsFrom(__DIR__.'/../views', 'livewire-fixture');
    }
}
