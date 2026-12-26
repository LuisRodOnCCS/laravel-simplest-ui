<div>
    <div data-tabs-mode="plain">
        <div wire:key="tabs-plain-wrapper" x-on:sui-change="$wire.set('plainTab', $event.detail.value)">
            <x-sui::tabs wire:key="tabs-plain-host" wire:ignore.self :value="$plainTab">
                <x-sui::tab
                    wire:key="plain-details-tab"
                    wire:ignore.self
                    name="details"
                    label="Details"
                    :hidden="$plainTab !== 'details'"
                    data-tab-panel="plain-details"
                >
                    Plain roundtrip details: {{ $message }}
                </x-sui::tab>
                <x-sui::tab
                    wire:key="plain-activity-tab"
                    wire:ignore.self
                    name="activity"
                    label="Activity"
                    :hidden="$plainTab !== 'activity'"
                    data-tab-panel="plain-activity"
                >
                    Plain roundtrip activity: {{ $message }}
                </x-sui::tab>
            </x-sui::tabs>
        </div>
    </div>

    <div data-tabs-mode="synced">
        <div wire:key="tabs-synced-wrapper" x-on:sui-change="$wire.set('syncedTab', $event.detail.value, false)">
            <x-sui::tabs wire:key="tabs-synced-host" wire:ignore.self :value="$syncedTab">
                <x-sui::tab
                    wire:key="synced-details-tab"
                    wire:ignore.self
                    name="details"
                    label="Details"
                    :hidden="$syncedTab !== 'details'"
                    data-tab-panel="synced-details"
                >
                    Synced details: {{ $message }}
                </x-sui::tab>
                <x-sui::tab
                    wire:key="synced-activity-tab"
                    wire:ignore.self
                    name="activity"
                    label="Activity"
                    :hidden="$syncedTab !== 'activity'"
                    data-tab-panel="synced-activity"
                >
                    Synced activity: {{ $message }}
                </x-sui::tab>
            </x-sui::tabs>
        </div>
    </div>

    <div data-tabs-mode="local">
        <div wire:key="tabs-local-wrapper">
            <x-sui::tabs wire:key="tabs-local-host" wire:ignore.self :value="$localTab">
                <x-sui::tab
                    wire:key="local-details-tab"
                    wire:ignore.self
                    name="details"
                    label="Details"
                    :hidden="$localTab !== 'details'"
                    data-tab-panel="local-details"
                >
                    Local details: {{ $message }}
                </x-sui::tab>
                <x-sui::tab
                    wire:key="local-activity-tab"
                    wire:ignore.self
                    name="activity"
                    label="Activity"
                    :hidden="$localTab !== 'activity'"
                    data-tab-panel="local-activity"
                >
                    Local activity: {{ $message }}
                </x-sui::tab>
            </x-sui::tabs>
        </div>
    </div>

    <div class="ui-cluster">
        <button type="button" wire:click="refreshPanels" data-tabs-refresh>Refresh panels</button>
        <span data-tabs-message>{{ $message }}</span>
    </div>
</div>
