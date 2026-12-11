<?php

declare(strict_types=1);

use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;
use LaravelSimplestUi\LaravelSimplestUi\Tests\PublishedComponentsTestCase;

final class PublishedComponentsTest extends PublishedComponentsTestCase
{
    public function test_published_components_fall_back_to_the_package_catalog(): void
    {
        (new LaravelSimplestUiServiceProvider(app()))->boot();

        $this->blade('<x-sui::button>Published</x-sui::button><x-sui::badge>Vendor</x-sui::badge>')
            ->assertSee('<button data-published-button>Published</button>', false)
            ->assertSee('ui-badge', false)
            ->assertSee('Vendor');
    }
}
