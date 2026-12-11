<?php

declare(strict_types=1);

use Illuminate\Contracts\View\View;
use LaravelSimplestUi\LaravelSimplestUi\LaravelSimplestUiServiceProvider;
use Livewire\Component;
use Livewire\Livewire;
use Livewire\LivewireServiceProvider;
use Orchestra\Testbench\TestCase;

class LivewireFixtureForm extends Component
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
        return view('fixture-form');
    }
}

final class BladeControlsProbe extends TestCase
{
    protected function getPackageProviders($app): array
    {
        return [LaravelSimplestUiServiceProvider::class, LivewireServiceProvider::class];
    }

    protected function setUp(): void
    {
        parent::setUp();
        config()->set('app.key', 'base64:'.base64_encode(str_repeat('a', 32)));
        $this->app['view']->addLocation(__DIR__.'/../views');
        Livewire::component('fixture-form', LivewireFixtureForm::class);
    }

    public function test_blade_input_and_livewire_validation_and_action(): void
    {
        Livewire::test('fixture-form')
            ->assertSeeHtml('wire:model="name"')
            ->call('save')
            ->assertHasErrors(['name' => 'required'])
            ->set('name', 'Ada')
            ->call('save')
            ->assertHasNoErrors()
            ->assertSee('Saved Ada');
    }
}
