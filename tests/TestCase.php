<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Tests;

use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;
use Orchestra\Testbench\TestCase as Orchestra;

abstract class TestCase extends Orchestra
{
    protected function setUp(): void
    {
        parent::setUp();

        // Package strings default to English; pin it so the suite does not
        // depend on SUI_WORKBENCH_LOCALE or the host environment.
        $this->app->setLocale('en');
    }

    protected function getPackageProviders($app): array
    {
        return [
            LaravelSimplestUiServiceProvider::class,
        ];
    }
}
