@props([
    'caption' => null,
])

<div {{ $attributes->class('ui-table-wrap')->merge(array_filter([
    'tabindex' => '0',
    'role' => filled($caption) ? 'region' : null,
    'aria-label' => filled($caption) ? $caption : null,
], fn ($value) => $value !== null)) }}>
    <table class="ui-table">
        @if (filled($caption))
            <caption>{{ $caption }}</caption>
        @endif

        {{ $slot }}
    </table>
</div>
