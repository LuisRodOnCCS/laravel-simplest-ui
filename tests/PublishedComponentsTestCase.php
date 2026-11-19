<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Tests;

use Illuminate\Foundation\Application;

abstract class PublishedComponentsTestCase extends TestCase
{
    protected function getEnvironmentSetUp($app): void
    {
        parent::getEnvironmentSetUp($app);

        /** @var Application $app */
        $app->setBasePath(__DIR__.'/Fixtures/PublishedComponents');
    }
}
