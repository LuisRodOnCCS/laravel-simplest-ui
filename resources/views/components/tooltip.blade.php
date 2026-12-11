@props([
    'content',
    'label' => 'Help',
])

<sui-tooltip content="{{ $content }}" {{ $attributes }}>
    <button type="button" class="ui-button ui-button--sm">{{ $label }}</button>
</sui-tooltip>
