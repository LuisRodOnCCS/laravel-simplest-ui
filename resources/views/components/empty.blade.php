@props([
    'title' => null,
])

<div {{ $attributes->class('ui-empty') }}>
    @if (filled($title))
        <p class="ui-empty__title">{{ $title }}</p>
    @endif

    <p class="ui-empty__body">{{ $slot }}</p>

    @isset($action)
        <div>{{ $action }}</div>
    @endisset
</div>
