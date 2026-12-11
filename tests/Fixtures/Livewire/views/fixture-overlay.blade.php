<div>
    <button type="button" wire:key="open-{{ $kind }}" data-open-overlay="{{ $kind }}" onclick="this.focus()" wire:click="openOverlay">Open {{ $kind }}</button>
    @if ($kind === 'drawer')
        <x-sui::drawer id="fixture-drawer" label="Fixture drawer" close-label="Close fixture drawer" wire:ignore.self>
            <x-slot:title>Fixture drawer</x-slot:title>
            <x-sui::input label="Drawer name" name="drawer-name" wire:model="name" :error="$errors->first('name')" />
            <button type="button" wire:click="save">Save drawer</button>
            <span>{{ $message }}</span>
        </x-sui::drawer>
    @else
        <x-sui::modal id="fixture-modal" label="Fixture modal" close-label="Close fixture modal" wire:ignore.self>
            <x-slot:title>Fixture modal</x-slot:title>
            <x-sui::input label="Modal name" name="modal-name" wire:model="name" :error="$errors->first('name')" />
            <button type="button" wire:click="save">Save modal</button>
            <span>{{ $message }}</span>
        </x-sui::modal>
    @endif
</div>
