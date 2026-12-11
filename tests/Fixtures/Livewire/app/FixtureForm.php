<?php

declare(strict_types=1);

namespace LivewireFixture;

use Illuminate\Contracts\View\View;
use Livewire\Component;

class FixtureForm extends Component
{
    public string $name = '';

    public string $message = '';

    public bool $showExtra = false;

    public function addTab(): void
    {
        $this->showExtra = true;
    }

    public function save(): void
    {
        $this->validate(['name' => 'required|min:3']);
        $this->message = 'Saved '.$this->name;
    }

    public function render(): View
    {
        return view('livewire-fixture::fixture-form');
    }
}
