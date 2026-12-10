@props([
    'links' => null,
    'label' => null,
    'navigate' => null,
])

@php
    $label ??= __('laravel-simplest-ui::components.layout.account');
    $items = $links ?? config('laravel-simplest-ui.account.links', []);
    $resolved = [];
    $navigate = $navigate === null ? null : (bool) filter_var($navigate, FILTER_VALIDATE_BOOLEAN);
    $wireNavigate = \LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi::navigatesWithLivewire($navigate);

    foreach ($items as $key => $item) {
        $route = is_string($item) ? $item : ($item['route'] ?? null);
        $itemLabel = is_string($item) ? $key : ($item['label'] ?? $key);

        if (! is_string($route) || $route === '' || ! app('router')->has($route)) {
            continue;
        }

        $resolved[] = [
            'label' => $itemLabel,
            'url' => route($route),
            'active' => request()->routeIs($route),
        ];
    }
@endphp

@if ($resolved !== [])
    <nav {{ $attributes->class('ui-cluster') }} aria-label="{{ $label }}">
        @foreach ($resolved as $item)
            <a class="ui-button ui-button--ghost ui-button--sm" href="{{ $item['url'] }}"
                @if ($item['active']) aria-current="page" @endif
                @if ($wireNavigate) wire:navigate @endif>{{ __($item['label']) }}</a>
        @endforeach
    </nav>
@endif
