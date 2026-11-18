<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Tests;

use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;
use Orchestra\Testbench\TestCase as Orchestra;

abstract class TestCase extends Orchestra
{
    protected function getPackageProviders($app): array
    {
        return [
            LaravelSimplestUiServiceProvider::class,
        ];
    }
}
