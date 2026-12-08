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

        config()->set('laravel-simplest-ui.account.links', [
            'Sign in' => 'login',
            'Register' => 'register',
        ]);

        config()->set('app.locale', getenv('SUI_WORKBENCH_LOCALE') ?: 'en');
    }
}
