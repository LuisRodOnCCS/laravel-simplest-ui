<?php

declare(strict_types=1);

use LaravelSimplestUi\LaravelSimplestUi\Tests\TestCase;

function normalizeHtml(string $html): string
{
    return trim((string) preg_replace('/\s+/', ' ', $html));
}

uses(TestCase::class)->in(__DIR__);
