@props([
    'label' => null,
    'open' => false,
    'showNames' => false,
])

@php
    $label ??= __('laravel-simplest-ui::components.avatar_group.label');
    $isOpen = filter_var($open, FILTER_VALIDATE_BOOLEAN);
    $shouldShowNames = filter_var($showNames, FILTER_VALIDATE_BOOLEAN);
@endphp

<sui-avatar-group label="{{ $label }}" @if ($isOpen) open @endif @if ($shouldShowNames) show-names @endif {{ $attributes }}>
    {{ $slot }}
</sui-avatar-group>
