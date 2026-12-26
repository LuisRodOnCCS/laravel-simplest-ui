<?php

declare(strict_types=1);

namespace LivewireFixture;

use Illuminate\Contracts\View\View;
use Livewire\Component;

class FixtureFlow extends Component
{
    public string $activeTab = 'details';

    public bool $pendingConfirm = false;

    public string $status = 'Ready';

    public string $log = 'No overlay opened yet.';

    public function openClient(): void
    {
        $this->status = 'Ready';
        $this->log = 'Parent opened.';
        $this->dispatch('sui:overlay-open', id: 'guidance-flow-client');
    }

    public function requestDelete(): void
    {
        $this->pendingConfirm = true;
        $this->log = 'Closing parent before opening child...';
        $this->dispatch('sui:overlay-close', id: 'guidance-flow-client');
    }

    public function openConfirm(): void
    {
        if (! $this->pendingConfirm) {
            return;
        }

        $this->pendingConfirm = false;
        $this->log = 'Parent closed; opening child.';
        $this->dispatch('sui:overlay-open', id: 'guidance-flow-confirm');
    }

    public function closeConfirm(): void
    {
        $this->log = 'Closing child...';
        $this->dispatch('sui:overlay-close', id: 'guidance-flow-confirm');
    }

    public function restoreClient(): void
    {
        $this->status = 'Returned to '.$this->activeTab.' tab';
        $this->log = 'Child closed; restored parent on '.$this->activeTab.'.';
        $this->dispatch('sui:overlay-open', id: 'guidance-flow-client');
    }

    public function render(): View
    {
        return view('livewire-fixture::fixture-flow');
    }
}
