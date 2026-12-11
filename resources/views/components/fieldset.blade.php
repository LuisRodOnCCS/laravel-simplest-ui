@props(['legend'])

<fieldset {{ $attributes->class('ui-fieldset') }}>
    <legend class="ui-fieldset__legend">{{ $legend }}</legend>
    {{ $slot }}
</fieldset>
