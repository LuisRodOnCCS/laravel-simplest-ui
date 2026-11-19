@props([
    'src' => null,
    'initials' => null,
    'alt' => null,
    'size' => null,
])

@php
    $classes = ['ui-avatar'];

    if (in_array($size, ['sm', 'lg'], true)) {
        $classes[] = 'ui-avatar--'.$size;
    }
@endphp

<span {{ $attributes->class($classes) }}>
    @if (filled($src))
        <img src="{{ $src }}" alt="{{ $alt ?? $initials ?? '' }}">
    @else
        {{ $initials ?? $slot }}
    @endif
</span>
