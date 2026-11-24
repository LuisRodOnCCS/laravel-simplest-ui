<div>
    <x-sui::input label="Name" name="name" wire:model="name" :error="$errors->first('name')" />
    <x-sui::button wire:click="save">Save</x-sui::button>
    <span>{{ $message }}</span>
    <button type="button" wire:click="addTab">Add activity tab</button>
    <x-sui::tabs value="overview" wire:ignore.self>
        <x-sui::tab name="overview" label="Overview">Overview panel</x-sui::tab>
        @if ($showExtra)
            <x-sui::tab name="activity" label="Activity">Activity panel</x-sui::tab>
        @endif
    </x-sui::tabs>
</div>
