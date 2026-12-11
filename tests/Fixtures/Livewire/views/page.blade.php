<x-sui::layout title="Livewire fixture" mobile-navigation header-floating theme-toggle>
    <x-slot:head>@livewireStyles</x-slot:head>
    <x-slot:alerts>
        <x-sui::alert variant="info" title="Fixture alerts">Navigation keeps the alerts preference.</x-sui::alert>
    </x-slot:alerts>
    <x-slot:sidebar>
        <x-sui::nav label="Fixture navigation">
            <x-sui::nav-item href="/first">First</x-sui::nav-item>
            <x-sui::nav-item href="/second">Second</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>
    <h1>{{ $page }}</h1>
    <livewire:fixture-form />
    <livewire:fixture-overlay kind="drawer" />
    <livewire:fixture-overlay kind="modal" />
    <div style="height: 1800px">Scrollable content</div>
    <x-slot:scripts>@livewireScripts</x-slot:scripts>
</x-sui::layout>
