@props([
    'variant' => null,
    'size' => null,
    'type' => 'button',
    'href' => null,
])

@php
    $classes = ['ui-button'];

    if (in_array($variant, ['primary', 'danger', 'ghost'], true)) {
        $classes[] = 'ui-button--'.$variant;
    }

    if ($size === 'sm') {
        $classes[] = 'ui-button--sm';
    }
@endphp

@if (filled($href))
    <a href="{{ $href }}" {{ $attributes->class($classes) }}>{{ $slot }}</a>
@else
    <button type="{{ $type }}" {{ $attributes->class($classes) }}>{{ $slot }}</button>
@endif
