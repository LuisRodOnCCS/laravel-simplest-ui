@props([
    'label' => null,
])

<div class="ui-radio-group" role="radiogroup" @if (filled($label)) aria-label="{{ $label }}" @endif {{ $attributes }}>
    @if (filled($label))
        <p class="ui-label">{{ $label }}</p>
    @endif

    {{ $slot }}
</div>
