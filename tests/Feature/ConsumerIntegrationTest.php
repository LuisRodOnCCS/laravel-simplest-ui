<?php

declare(strict_types=1);

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\Vite;
use LaravelSimplestUi\LaravelSimplestUi\Tests\ConsumerTestCase;

final class ConsumerIntegrationTest extends ConsumerTestCase
{
    public function test_host_layout_renders_both_published_views_and_component_fallback(): void
    {
        $this->get('/fake-consumer')
            ->assertOk()
            ->assertSee('Published consumer dashboard')
            ->assertSee('Published consumer page')
            ->assertSee('aria-label="Published navigation"', false)
            ->assertSee('aria-current="page"', false)
            ->assertSee('data-published-button', false)
            ->assertSee('ui-badge', false)
            ->assertDontSee('Vendor consumer page');
    }

    public function test_host_can_use_its_own_layout(): void
    {
        config()->set('fake-consumer.layout', 'fake-consumer::host-layout');

        $this->get('/fake-consumer')
            ->assertOk()
            ->assertSee('id="custom-host"', false)
            ->assertSee('Published consumer page')
            ->assertDontSee('ui-skip-link');
    }

    public function test_embedded_shell_does_not_add_a_nested_main_landmark(): void
    {
        $html = $this->get('/fake-consumer/embedded')
            ->assertOk()
            ->assertSee('Embedded consumer content')
            ->assertSee('aria-current="page"', false)
            ->getContent();

        expect(substr_count((string) $html, '<main'))->toBe(1);
    }

    public function test_published_assets_are_loaded_once_in_an_embedded_consumer(): void
    {
        $files = app(Filesystem::class);
        $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-consumer-'.bin2hex(random_bytes(8));
        $oldPublic = app()->publicPath();
        $files->ensureDirectoryExists($directory.'/vendor/laravel-simplest-ui');
        $files->copyDirectory(dirname(__DIR__, 2).'/public/build', $directory.'/vendor/laravel-simplest-ui/build');
        app()->usePublicPath($directory);
        config()->set('laravel-simplest-ui.assets.mode', 'package');

        try {
            $html = $this->get('/fake-consumer/embedded')->assertOk()->getContent();

            expect(substr_count((string) $html, '<link rel="stylesheet"'))->toBe(1)
                ->and(substr_count((string) $html, '<script type="module"'))->toBe(1)
                ->and((string) $html)->toContain('vendor/laravel-simplest-ui/build/assets/');
        } finally {
            app()->usePublicPath($oldPublic);
            $files->deleteDirectory($directory);
        }
    }

    public function test_host_vite_assets_are_loaded_once_in_an_embedded_consumer(): void
    {
        $files = app(Filesystem::class);
        $directory = sys_get_temp_dir().DIRECTORY_SEPARATOR.'sui-consumer-vite-'.bin2hex(random_bytes(8));
        $oldPublic = app()->publicPath();
        $files->ensureDirectoryExists($directory.'/build');
        $files->put($directory.'/build/manifest.json', json_encode([
            'resources/js/app.js' => [
                'file' => 'assets/app-hash.js',
                'src' => 'resources/js/app.js',
                'isEntry' => true,
                'css' => ['assets/app-hash.css'],
            ],
        ], JSON_THROW_ON_ERROR));
        app()->usePublicPath($directory);
        app(Vite::class)->useHotFile($directory.'/hot');
        config()->set('laravel-simplest-ui.assets.vite', ['resources/js/app.js']);

        try {
            $html = (string) $this->get('/fake-consumer/embedded')->assertOk()->getContent();

            expect(substr_count($html, 'rel="stylesheet"'))->toBe(1)
                ->and(substr_count($html, '<script type="module"'))->toBe(1)
                ->and($html)->toContain('app-hash.css', 'app-hash.js')
                ->not->toContain('vendor/laravel-simplest-ui/build/');
        } finally {
            app()->usePublicPath($oldPublic);
            $files->deleteDirectory($directory);
        }
    }
}
