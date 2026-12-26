<div data-fixture-flow>
    <div class="ui-cluster">
        <button type="button" wire:click="openClient" data-flow-open>Open guidance client</button>
        <span data-flow-status>{{ $status }}</span>
    </div>
    <p data-flow-log>{{ $log }}</p>

    <x-sui::modal
        id="guidance-flow-client"
        label="Guidance client"
        close-label="Close guidance client"
        wire:ignore.self
    >
        <x-slot:title>Guidance client</x-slot:title>

        <div
            wire:key="guidance-tabs-wrapper"
            x-on:sui-change="$wire.set('activeTab', $event.detail.value, false)"
        >
            <x-sui::tabs wire:key="guidance-tabs-host" wire:ignore.self :value="$activeTab">
                <x-sui::tab
                    wire:key="guidance-details-tab"
                    wire:ignore.self
                    name="details"
                    label="Details"
                    :hidden="$activeTab !== 'details'"
                    data-guidance-panel="details"
                >
                    Guidance details panel
                </x-sui::tab>
                <x-sui::tab
                    wire:key="guidance-contacts-tab"
                    wire:ignore.self
                    name="contacts"
                    label="Contacts"
                    :hidden="$activeTab !== 'contacts'"
                    data-guidance-panel="contacts"
                >
                    Guidance contacts panel
                </x-sui::tab>
            </x-sui::tabs>
        </div>

        <button type="button" wire:click="requestDelete" data-flow-delete>Request delete</button>
    </x-sui::modal>

    <x-sui::modal
        id="guidance-flow-confirm"
        label="Confirm delete"
        close-label="Close confirmation"
        wire:ignore.self
    >
        <x-slot:title>Confirm delete</x-slot:title>
        <p>Confirm delete for the selected guidance client.</p>
        <button type="button" wire:click="closeConfirm" data-flow-keep>Keep client</button>
        <button type="button" wire:click="closeConfirm" data-flow-confirm-delete>Confirm delete</button>
    </x-sui::modal>
</div>
