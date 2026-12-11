@props([
    'name',
    'label',
])

<div data-tab="{{ $name }}" label="{{ $label }}" {{ $attributes }}>
    {{ $slot }}
</div>
