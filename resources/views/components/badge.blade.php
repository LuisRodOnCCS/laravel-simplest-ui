@props([
    'variant' => null,
])

@php
    $classes = ['ui-badge'];

    if (in_array($variant, ['primary', 'success', 'warning', 'danger', 'info', 'outline'], true)) {
        $classes[] = 'ui-badge--'.$variant;
    }
@endphp

<span {{ $attributes->class($classes) }}>{{ $slot }}</span>
