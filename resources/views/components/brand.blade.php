@props([
    'href' => '/',
    'src' => null,
    'alt' => null,
    'label' => null,
    'mark' => null,
    'navigate' => null,
])

@php
    $initial = $mark ?? Illuminate\Support\Str::upper(Illuminate\Support\Str::substr((string) ($label ?? config('app.name')), 0, 1));
    $navigate = $navigate === null ? null : filter_var($navigate, FILTER_VALIDATE_BOOLEAN);
    $wireNavigate = \LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi::navigatesWithLivewire($navigate);
@endphp

{{-- Presence, not value: an explicit wire:navigate opts out of the automatic directive. --}}
<a href="{{ $href }}"@if ($wireNavigate && ! $attributes->has('wire:navigate')) wire:navigate @endif {{ $attributes->class('ui-topbar__brand') }}>
    @if (filled($src))
        <img src="{{ $src }}" alt="{{ $alt ?? '' }}" @if (blank($alt)) aria-hidden="true" @endif>
    @elseif ($slot->isNotEmpty())
        {{ $slot }}
    @else
        <span class="ui-topbar__mark" aria-hidden="true">{{ $initial }}</span>
    @endif

    @if (filled($label))
        <span>{{ $label }}</span>
    @endif
</a>
