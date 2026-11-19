@props([
    'variant' => 'text',
])

@php
    $classes = ['ui-skeleton'];

    if (in_array($variant, ['text', 'title', 'avatar', 'block'], true)) {
        $classes[] = 'ui-skeleton--'.$variant;
    }
@endphp

<div aria-hidden="true" {{ $attributes->class($classes) }}></div>
