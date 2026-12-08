<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\View;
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

        $this->registerComponents();

        Blade::directive('suiStyles', fn (): string => '<?php echo app(\\LaravelSimplestUi\\LaravelSimplestUi\\Assets::class)->styles(); ?>');
        Blade::directive('suiScripts', fn (): string => '<?php echo app(\\LaravelSimplestUi\\LaravelSimplestUi\\Assets::class)->scripts(); ?>');
        Blade::directive('suiTheme', fn (): string => '<?php echo app(\\LaravelSimplestUi\\LaravelSimplestUi\\Assets::class)->themeScript(); ?>');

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

    /**
     * Register the `sui::` component catalog once, even if the provider boots
     * twice (host application plus an intermediate package).
     */
    protected function registerComponents(): void
    {
        /** @var array<int, array{path?: string, prefix?: string|null, prefixHash?: string, namespaces?: array<string, string>}> $paths */
        $paths = Blade::getAnonymousComponentPaths();

        foreach ($paths as $componentPath) {
            if (($componentPath['prefix'] ?? null) === 'sui') {
                return;
            }
        }

        $path = $this->app->make(LaravelSimplestUi::class)->componentsPath();
        $packagePath = dirname(__DIR__).'/resources/views/components';

        Blade::anonymousComponentPath($path, 'sui');

        if ($path !== $packagePath) {
            /** @var array<int, array{prefix?: string|null, prefixHash: string}> $registeredPaths */
            $registeredPaths = Blade::getAnonymousComponentPaths();

            foreach ($registeredPaths as $registeredPath) {
                if (($registeredPath['prefix'] ?? null) === 'sui') {
                    View::addNamespace($registeredPath['prefixHash'], $packagePath);

                    break;
                }
            }
        }
    }
}
