<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Facades;

use Illuminate\Support\Facades\Facade;

/**
 * @see \LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi
 */
class LaravelSimplestUi extends Facade
{
    protected static function getFacadeAccessor(): string
    {
        return \LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUi::class;
    }
}
