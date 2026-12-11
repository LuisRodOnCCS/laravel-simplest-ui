@props([
    'label' => null,
])

<fieldset {{ $attributes->class('ui-radio-group') }}>
    @if (filled($label))
        <legend class="ui-label">{{ $label }}</legend>
    @endif

    {{ $slot }}
</fieldset>
