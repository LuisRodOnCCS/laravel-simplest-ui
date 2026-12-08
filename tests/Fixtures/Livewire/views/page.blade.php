<x-sui::layout title="Livewire fixture" mobile-navigation header-floating theme-toggle>
    <x-slot:head>@livewireStyles</x-slot:head>
    <x-slot:alerts>
        <x-sui::alert variant="info" title="Fixture alerts">Navigation keeps the alerts preference.</x-sui::alert>
    </x-slot:alerts>
    <x-slot:sidebar>
        <nav aria-label="Fixture navigation">
            <a href="/first" wire:navigate>First</a>
            <a href="/second" wire:navigate>Second</a>
        </nav>
    </x-slot:sidebar>
    <h1>{{ $page }}</h1>
    <livewire:fixture-form />
    <livewire:fixture-overlay kind="drawer" />
    <livewire:fixture-overlay kind="modal" />
    <div style="height: 1800px">Scrollable content</div>
    <x-slot:scripts>@livewireScripts</x-slot:scripts>
</x-sui::layout>
