@props([
    'caption' => null,
])

<div {{ $attributes->class('ui-table-wrap') }}>
    <table class="ui-table">
        @if (filled($caption))
            <caption>{{ $caption }}</caption>
        @endif

        {{ $slot }}
    </table>
</div>
