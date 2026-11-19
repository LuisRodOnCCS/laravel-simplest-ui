<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Tests;

use LaravelSimplestUi\LaravelSimplestUi\Tests\Fixtures\Consumer\ConsumerServiceProvider;

abstract class ConsumerTestCase extends PublishedComponentsTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        $this->app->register(ConsumerServiceProvider::class);
    }

    protected function getEnvironmentSetUp($app): void
    {
        parent::getEnvironmentSetUp($app);
        $app['config']->set('view.paths', [__DIR__.'/Fixtures/PublishedComponents/resources/views']);
        $app['config']->set('laravel-simplest-ui.assets.vite', []);
    }
}
