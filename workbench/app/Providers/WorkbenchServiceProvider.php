<?php

namespace Workbench\App\Providers;

use Illuminate\Support\ServiceProvider;

class WorkbenchServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        config()->set('laravel-simplest-ui.assets.vite', [
            'workbench/resources/css/simplest-ui.css',
            'workbench/resources/js/simplest-ui.js',
        ]);
    }
}
