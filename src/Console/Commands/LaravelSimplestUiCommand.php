<?php

declare(strict_types=1);

namespace LaravelSimplestUi\LaravelSimplestUi\Console\Commands;

use Illuminate\Console\Command;

class LaravelSimplestUiCommand extends Command
{
    /**
     * The command signature.
     */
    protected $signature = 'laravel-simplest-ui:placeholder';

    /**
     * The command description.
     */
    protected $description = 'Placeholder Artisan command shipped by the package laravel-simplest-ui.';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $this->line('LaravelSimplestUi placeholder command executed.');

        return self::SUCCESS;
    }
}
