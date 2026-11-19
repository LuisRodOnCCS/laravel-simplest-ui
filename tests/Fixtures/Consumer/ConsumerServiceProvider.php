<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Tests\Fixtures\Consumer;

use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

class ConsumerServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/views', 'fake-consumer');

        Route::middleware('web')->get('/fake-consumer', fn () => view('fake-consumer::index'));
        Route::middleware('web')->get('/fake-consumer/embedded', fn () => view('fake-consumer::embedded'));
    }
}
