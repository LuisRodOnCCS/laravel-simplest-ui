@props([
    'bordered' => true,
])

@php
    $isBordered = filter_var($bordered, FILTER_VALIDATE_BOOLEAN);
@endphp

<footer {{ $attributes->class(['ui-app-shell__footer', 'ui-app-shell__footer--plain' => ! $isBordered]) }}>
    <div class="ui-grid ui-grid--auto">
        {{ $slot }}
    </div>
</footer>
