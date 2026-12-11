@props([
    'href' => null,
    'active' => false,
    'disabled' => false,
    'navigate' => null,
])

@php
    $classes = ['ui-nav__item'];

    if ((bool) $active) {
        $classes[] = 'ui-nav__item--active';
    }

    if ((bool) $disabled) {
        $classes[] = 'ui-nav__item--disabled';
    }

    $navigate = $navigate === null ? null : (bool) filter_var($navigate, FILTER_VALIDATE_BOOLEAN);
    $wireNavigate = \LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi::navigatesWithLivewire($navigate);
@endphp

@if (filled($href))
    <a
        href="{{ $href }}"
        @if ((bool) $active) aria-current="page" @endif
        @if ((bool) $disabled) aria-disabled="true" tabindex="-1" @endif
        @if ($wireNavigate && ! $attributes->has('wire:navigate')) wire:navigate @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</a>
@else
    <button
        type="button"
        @if ((bool) $disabled) disabled @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</button>
@endif
