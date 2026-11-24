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

<span {{ $attributes->class($classes)->merge(['role' => 'status', 'aria-label' => $label]) }}></span>
