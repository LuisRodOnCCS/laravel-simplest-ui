@props([
    'caption' => null,
])

<div {{ $attributes->class('ui-table-wrap')->merge(array_filter([
    'tabindex' => '0',
    'role' => filled($caption) || filled($attributes->get('aria-label')) || filled($attributes->get('aria-labelledby')) ? 'region' : null,
    'aria-label' => filled($caption) ? $caption : null,
], fn ($value) => $value !== null)) }}>
    <table class="ui-table">
        @if (filled($caption))
            <caption>{{ $caption }}</caption>
        @endif

        {{ $slot }}
    </table>
</div>
