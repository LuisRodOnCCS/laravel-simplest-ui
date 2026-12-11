@props([
    'label' => 'Menu',
    'open' => false,
])

<sui-dropdown @if ($open) open @endif {{ $attributes }}>
    <span slot="trigger">{{ $label }}</span>

    {{ $slot }}
</sui-dropdown>
