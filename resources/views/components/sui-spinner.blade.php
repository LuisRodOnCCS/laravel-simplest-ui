@props([
    'size' => null,
    'label' => 'Loading',
])

@php
    $classes = ['ui-spinner'];

    if (in_array($size, ['sm', 'lg'], true)) {
        $classes[] = 'ui-spinner--'.$size;
    }
@endphp

<span role="status" {{ $attributes->class($classes)->merge(['aria-label' => $label]) }}></span>
