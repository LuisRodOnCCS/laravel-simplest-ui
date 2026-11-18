@props([
    'label',
    'open' => false,
])

<sui-popover
    label="{{ $label }}"
    @if ($open) open @endif
    {{ $attributes }}
>
    <button slot="trigger" type="button" class="ui-button">{{ $label }}</button>

    <div slot="content">{{ $slot }}</div>
</sui-popover>
