@props([
    'brand' => null,
    'href' => '/',
    'mark' => null,
    'glass' => false,
])

@php
    $resolvedMark = $mark ?? Illuminate\Support\Str::upper(Illuminate\Support\Str::substr((string) $brand, 0, 1));
    $isGlass = filter_var($glass, FILTER_VALIDATE_BOOLEAN);
@endphp

<header {{ $attributes->class(['ui-topbar', 'ui-topbar--glass' => $isGlass]) }}>
    <a class="ui-topbar__brand" href="{{ $href }}">
        <span class="ui-topbar__mark" aria-hidden="true">{{ $resolvedMark }}</span>
        <span>{{ $brand }}</span>
    </a>

    @isset($controls)
        <div class="ui-topbar__controls">{{ $controls }}</div>
    @endisset
</header>
