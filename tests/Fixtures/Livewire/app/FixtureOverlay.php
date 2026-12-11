<?php

declare(strict_types=1);

namespace LivewireFixture;

use Illuminate\Contracts\View\View;
use Livewire\Component;

class FixtureOverlay extends Component
{
    public string $kind = 'drawer';

    public string $name = '';

    public string $message = '';

    public function openOverlay(): void
    {
        $this->dispatch('sui:overlay-open', id: 'fixture-'.$this->kind);
    }

    public function save(): void
    {
        $this->validate(['name' => 'required|min:3']);
        $this->message = 'Saved '.$this->name;
        $this->dispatch('sui:overlay-close', id: 'fixture-'.$this->kind);
    }

    public function render(): View
    {
        return view('livewire-fixture::fixture-overlay');
    }
}
