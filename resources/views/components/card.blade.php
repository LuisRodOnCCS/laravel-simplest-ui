@props([
    'raised' => false,
    'glass' => false,
    'title' => null,
])

<article
    {{ $attributes->class([
        'ui-card',
        'ui-card--raised' => (bool) $raised,
        'ui-card--glass' => (bool) $glass,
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
