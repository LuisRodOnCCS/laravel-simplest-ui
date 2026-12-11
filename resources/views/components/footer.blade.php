@props([
    'bordered' => true,
])

<footer {{ $attributes->class(['ui-app-shell__footer', 'ui-app-shell__footer--plain' => ! $bordered]) }}>
    <div class="ui-grid ui-grid--auto">
        {{ $slot }}
    </div>
</footer>
