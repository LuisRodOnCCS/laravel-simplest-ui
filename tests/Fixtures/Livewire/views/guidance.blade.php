<x-sui::layout title="Livewire guidance fixture" mobile-navigation header-floating theme-toggle>
    <x-slot:head>@livewireStyles</x-slot:head>
    <x-slot:sidebar>
        <x-sui::nav label="Fixture navigation">
            <x-sui::nav-item href="/first">First</x-sui::nav-item>
            <x-sui::nav-item href="/second">Second</x-sui::nav-item>
            <x-sui::nav-item href="/guidance">Guidance</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>

    <h1>guidance</h1>
    <livewire:fixture-tabs />
    <livewire:fixture-flow />

    <x-slot:scripts>
        @livewireScripts
        <script>
            (() => {
                const callFlow = (action) => {
                    const flow = document.querySelector('[data-fixture-flow]');
                    const id = flow?.getAttribute('wire:id');
                    if (!id || !window.Livewire) return;
                    window.Livewire.find(id)?.call(action);
                };
                const bindFlow = () => {
                    const once = (element, action) => {
                        if (!element || element.dataset.flowBound === 'true') return;
                        element.dataset.flowBound = 'true';
                        element.addEventListener('sui-close', () => callFlow(action));
                    };
                    once(document.getElementById('guidance-flow-client'), 'openConfirm');
                    once(document.getElementById('guidance-flow-confirm'), 'restoreClient');
                };

                document.addEventListener('livewire:init', bindFlow);
                document.addEventListener('livewire:navigated', bindFlow);
                bindFlow();
            })();
        </script>
    </x-slot:scripts>
</x-sui::layout>
