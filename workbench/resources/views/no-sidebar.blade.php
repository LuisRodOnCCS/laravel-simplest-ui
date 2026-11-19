<x-sui::layout title="No sidebar · Simplest UI" brand="Simplest UI" :sidebar="false" theme="dark">
    <x-slot:controls>
        <x-sui::button size="sm" data-theme-toggle>Toggle theme</x-sui::button>
        <x-sui::button href="/" size="sm">Back to workbench</x-sui::button>
    </x-slot:controls>

    <x-sui::card>
        <x-slot:header>
            <h1 class="ui-card__title">No sidebar</h1>
        </x-slot:header>
        <div class="ui-stack">
            <p>This example uses the app layout with <code>:sidebar="false"</code>.</p>
            <p>The shared topbar and main landmark remain available without sidebar navigation.</p>
            <div class="ui-cluster">
                <x-sui::button href="/demo/auth/sign-in">View sign in</x-sui::button>
                <x-sui::button href="/demo/auth/register">View registration</x-sui::button>
            </div>
        </div>
    </x-sui::card>
</x-sui::layout>
