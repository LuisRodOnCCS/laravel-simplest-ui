@props([
    'href' => null,
    'active' => false,
    'disabled' => false,
])

@php
    $classes = ['ui-nav__item'];

    if ((bool) $active) {
        $classes[] = 'ui-nav__item--active';
    }

    if ((bool) $disabled) {
        $classes[] = 'ui-nav__item--disabled';
    }
@endphp

@if (filled($href))
    <a
        href="{{ $href }}"
        @if ((bool) $active) aria-current="page" @endif
        @if ((bool) $disabled) aria-disabled="true" tabindex="-1" @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</a>
@else
    <button
        type="button"
        @if ((bool) $disabled) disabled @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</button>
@endif
