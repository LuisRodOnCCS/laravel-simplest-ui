<x-sui::layout title="Nested overlay flow · Simplest UI" brand="Simplest UI" theme-toggle>
    <x-slot:brand>
        <x-sui::brand href="/">@include('laravel-simplest-ui::partials.brand-logo')</x-sui::brand>
    </x-slot:brand>

    <x-slot:sidebar>
        <x-sui::nav label="Workbench sections">
            <x-sui::nav-group-title>Overview</x-sui::nav-group-title>
            <x-sui::nav-item href="/">Layout preview</x-sui::nav-item>
            <x-sui::nav-item href="/demo">Component demo</x-sui::nav-item>
            <x-sui::nav-group-title>Layout examples</x-sui::nav-group-title>
            <x-sui::nav-item href="/demo/nested-flow" active>Nested overlay flow</x-sui::nav-item>
            <x-sui::nav-item href="/demo/auth/sign-in">Sign in</x-sui::nav-item>
            <x-sui::nav-item href="/demo/no-sidebar">No sidebar</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>

    <div class="ui-stack" data-overlay-flow>
        <x-sui::alert variant="info" title="One active overlay per flow">
            Open the client details, select a tab, request deletion, close the
            confirmation, and return to the same client tab.
        </x-sui::alert>

        <x-sui::card title="Client details flow">
            <div class="ui-stack">
                <p>
                    The parent overlay closes before the confirmation opens. Its
                    component stays mounted until <code>sui-close</code>, then the
                    confirmation closes and the parent reopens on the remembered tab.
                </p>
                <div class="ui-cluster">
                    <x-sui::button variant="primary" data-flow-open="flow-client">Open client details</x-sui::button>
                    <span class="ui-help" data-flow-status>Ready</span>
                </div>
                <p class="ui-help" data-flow-event-log>No overlay opened yet.</p>
            </div>
        </x-sui::card>
    </div>

    <x-sui::modal id="flow-client" label="Client details" close-label="Close client details">
        <x-slot:title>Client details</x-slot:title>
        <div data-flow-parent>
            <x-sui::tabs value="details" data-flow-tabs>
                <x-sui::tab name="details" label="Details">
                    <p><strong>Acme</strong> · Active client · Owner: Ada Lovelace</p>
                </x-sui::tab>
                <x-sui::tab name="contacts" label="Contacts">
                    <p>Ada Lovelace · ada@example.test · Primary contact</p>
                </x-sui::tab>
            </x-sui::tabs>
        </div>
        <x-slot:footer>
            <x-sui::button variant="ghost" data-flow-close>Cancel</x-sui::button>
            <x-sui::button variant="danger" data-flow-child="flow-confirm">Delete client</x-sui::button>
        </x-slot:footer>
    </x-sui::modal>

    <x-sui::modal id="flow-confirm" label="Delete client?" close-label="Close confirmation">
        <x-slot:title>Delete client?</x-slot:title>
        <p>This confirmation opens only after the client modal has finished closing.</p>
        <x-slot:footer>
            <x-sui::button variant="ghost" data-flow-cancel>Keep client</x-sui::button>
            <x-sui::button variant="danger" data-flow-confirm>Confirm delete</x-sui::button>
        </x-slot:footer>
    </x-sui::modal>
</x-sui::layout>
