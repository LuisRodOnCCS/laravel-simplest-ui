@props([
    'label' => 'Team members',
    'open' => false,
    'showNames' => false,
])

<sui-avatar-group label="{{ $label }}" @if($open) open @endif @if($showNames) show-names @endif {{ $attributes }}>
    {{ $slot }}
</sui-avatar-group>
