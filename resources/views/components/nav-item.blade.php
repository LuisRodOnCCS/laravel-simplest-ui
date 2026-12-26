@props([
    'href' => null,
    'active' => false,
    'disabled' => false,
    'navigate' => null,
])

@php
    $classes = ['ui-nav__item'];
    $isActive = filter_var($active, FILTER_VALIDATE_BOOLEAN);
    $isDisabled = filter_var($disabled, FILTER_VALIDATE_BOOLEAN);

    if ($isActive) {
        $classes[] = 'ui-nav__item--active';
    }

    if ($isDisabled) {
        $classes[] = 'ui-nav__item--disabled';
    }

    $navigate = $navigate === null ? null : filter_var($navigate, FILTER_VALIDATE_BOOLEAN);
    $wireNavigate = \LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi::navigatesWithLivewire($navigate);
@endphp

@if (filled($href))
    <a
        href="{{ $href }}"
        @if ($isActive) aria-current="page" @endif
        @if ($isDisabled) aria-disabled="true" tabindex="-1" @endif
        {{-- Presence, not value: an explicit wire:navigate opts out of the automatic directive. --}}
        @if ($wireNavigate && ! $attributes->has('wire:navigate')) wire:navigate @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</a>
@else
    <button
        type="button"
        @if ($isDisabled) disabled @endif
        {{ $attributes->class($classes) }}>{{ $slot }}</button>
@endif
