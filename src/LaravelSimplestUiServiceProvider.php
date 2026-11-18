<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;
use LaravelSimplestUi\LaravelSimplestUi\Console\Commands\LaravelSimplestUiCommand;

class LaravelSimplestUiServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/laravel-simplest-ui.php', 'laravel-simplest-ui');

        $this->app->singleton(LaravelSimplestUi::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->loadRoutesFrom(__DIR__.'/../routes/laravel-simplest-ui.php');

        $this->loadViewsFrom(__DIR__.'/../resources/views', 'laravel-simplest-ui');

        $this->loadTranslationsFrom(__DIR__.'/../lang', 'laravel-simplest-ui');

        Blade::anonymousComponentPath(__DIR__.'/../resources/views/components');

        if (! $this->app->runningInConsole()) {
            return;
        }

        $this->publishes([
            __DIR__.'/../config/laravel-simplest-ui.php' => config_path('laravel-simplest-ui.php'),
        ], ['laravel-simplest-ui', 'laravel-simplest-ui-config']);

        $this->publishes([
            __DIR__.'/../resources/views' => resource_path('views/vendor/laravel-simplest-ui'),
        ], ['laravel-simplest-ui', 'laravel-simplest-ui-views']);

        $this->publishes([
            __DIR__.'/../lang' => $this->app->langPath('vendor/laravel-simplest-ui'),
        ], ['laravel-simplest-ui', 'laravel-simplest-ui-lang']);

        $this->publishes([
            __DIR__.'/../public' => public_path('vendor/laravel-simplest-ui'),
        ], ['laravel-simplest-ui', 'laravel-simplest-ui-assets']);

        $this->publishesMigrations([
            __DIR__.'/../database/migrations' => database_path('migrations'),
        ], ['laravel-simplest-ui', 'laravel-simplest-ui-migrations']);

        $this->commands([
            LaravelSimplestUiCommand::class,
        ]);
    }
}
