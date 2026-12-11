@props([
    'label' => null,
    'open' => false,
    'showNames' => false,
])

@php
    $label ??= __('laravel-simplest-ui::components.avatar_group.label');
@endphp

<sui-avatar-group label="{{ $label }}" @if($open) open @endif @if($showNames) show-names @endif {{ $attributes }}>
    {{ $slot }}
</sui-avatar-group>
