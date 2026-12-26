@props([
    'raised' => false,
    'glass' => false,
    'title' => null,
])

@php
    $isRaised = filter_var($raised, FILTER_VALIDATE_BOOLEAN);
    $isGlass = filter_var($glass, FILTER_VALIDATE_BOOLEAN);
@endphp

<article
    {{ $attributes->class([
        'ui-card',
        'ui-card--raised' => $isRaised,
        'ui-card--glass' => $isGlass,
    ]) }}
>
    @if (isset($header))
        <div class="ui-card__header">{{ $header }}</div>
    @elseif (filled($title))
        <div class="ui-card__header">
            <h3 class="ui-card__title">{{ $title }}</h3>
        </div>
    @endif

    <div class="ui-card__body">{{ $slot }}</div>

    @isset($footer)
        <div class="ui-card__footer">{{ $footer }}</div>
    @endisset
</article>
