@props([
    'label',
    'open' => false,
])

@php
    $isOpen = filter_var($open, FILTER_VALIDATE_BOOLEAN);
@endphp

<sui-popover
    label="{{ $label }}"
    @if ($isOpen) open @endif
    {{ $attributes }}
>
    <button slot="trigger" type="button" class="ui-button">{{ $label }}</button>

    <div slot="content">{{ $slot }}</div>
</sui-popover>
