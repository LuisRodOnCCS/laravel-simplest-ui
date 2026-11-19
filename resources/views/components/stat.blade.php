@props([
    'label',
    'value',
    'hint' => null,
])

<div {{ $attributes->class('ui-stat') }}>
    <p class="ui-stat__label">{{ $label }}</p>
    <p class="ui-stat__value">{{ $value }}</p>

    @if (filled($hint))
        <p class="ui-stat__hint">{{ $hint }}</p>
    @endif
</div>
