<?php

declare(strict_types=1);

namespace LivewireFixture;

use Illuminate\Contracts\View\View;
use Livewire\Component;

class FixtureTabs extends Component
{
    public string $plainTab = 'details';

    public string $syncedTab = 'details';

    public string $localTab = 'details';

    public string $message = 'Panel content v1';

    public function refreshPanels(): void
    {
        $this->message = 'Panel content v2';
    }

    public function render(): View
    {
        return view('livewire-fixture::fixture-tabs');
    }
}
