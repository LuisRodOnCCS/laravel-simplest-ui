@props([
    'size' => null,
    'label' => null,
])

@php
    $classes = ['ui-spinner'];
    $label ??= __('laravel-simplest-ui::components.spinner.label');

    if (in_array($size, ['sm', 'lg'], true)) {
        $classes[] = 'ui-spinner--'.$size;
    }
@endphp

<span {{ $attributes->class($classes)->merge(['role' => 'status', 'aria-label' => $label]) }}></span>
