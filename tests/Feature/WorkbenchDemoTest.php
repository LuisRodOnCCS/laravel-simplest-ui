<?php

declare(strict_types=1);

it('renders the workbench demo view', function () {
    $this->withoutVite();

    $rendered = view()
        ->file(__DIR__.'/../../workbench/resources/views/demo.blade.php')
        ->render();

    expect($rendered)
        ->toContain('Package workbench')
        ->toContain('ui-app-shell')
        ->toContain('<sui-drawer')
        ->toContain('<sui-modal')
        ->toContain('data-open="filters"')
        ->toContain('ui-table-wrap', 'href="#sui-main-content"', 'id="sui-main-content"')
        ->and(substr_count($rendered, '<html'))->toBe(1)
        ->and(substr_count($rendered, '<main'))->toBe(1);
});
