@props([
    'label' => 'Menu',
    'open' => false,
])

@php
    $isOpen = filter_var($open, FILTER_VALIDATE_BOOLEAN);
@endphp

<sui-dropdown @if ($isOpen) open @endif {{ $attributes }}>
    <span slot="trigger">{{ $label }}</span>

    {{ $slot }}
</sui-dropdown>
