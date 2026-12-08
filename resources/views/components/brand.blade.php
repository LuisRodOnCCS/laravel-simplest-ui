@props([
    'href' => '/',
    'src' => null,
    'alt' => null,
    'label' => null,
    'mark' => null,
])

@php
    $initial = $mark ?? Illuminate\Support\Str::upper(Illuminate\Support\Str::substr((string) ($label ?? config('app.name')), 0, 1));
@endphp

<a href="{{ $href }}" {{ $attributes->class('ui-topbar__brand') }}>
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
