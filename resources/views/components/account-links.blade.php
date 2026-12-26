@props([
    'links' => null,
    'label' => null,
    'navigate' => null,
])

@php
    $label ??= __('laravel-simplest-ui::components.layout.account');
    $items = $links ?? config('laravel-simplest-ui.account.links', []);
    $resolved = [];
    $navigate = $navigate === null ? null : filter_var($navigate, FILTER_VALIDATE_BOOLEAN);
    $wireNavigate = \LaravelSimplestUi\LaravelSimplestUi\Facades\LaravelSimplestUi::navigatesWithLivewire($navigate);

    foreach ($items as $key => $item) {
        $route = is_string($item) ? $item : (is_array($item) ? ($item['route'] ?? null) : null);
        $itemLabel = is_string($item) ? $key : (is_array($item) ? ($item['label'] ?? $key) : $key);

        if (! is_string($route) || $route === '' || ! app('router')->has($route)) {
            continue;
        }

        $method = is_array($item) ? strtoupper(trim((string) ($item['method'] ?? 'GET'))) : 'GET';
        $method = $method === '' ? 'GET' : $method;
        $guard = is_array($item) && is_string($item['guard'] ?? null) && $item['guard'] !== ''
            ? $item['guard']
            : null;
        $when = is_array($item) && is_string($item['when'] ?? null)
            ? strtolower($item['when'])
            : null;
        $when = in_array($when, ['auth', 'guest'], true) ? $when : null;

        if ($when !== null) {
            try {
                $authenticated = auth($guard)->check();
            } catch (InvalidArgumentException) {
                continue;
            }

            if (($when === 'auth' && ! $authenticated) || ($when === 'guest' && $authenticated)) {
                continue;
            }
        }

        $isLink = $method === 'GET';

        $resolved[] = [
            'label' => (string) $itemLabel,
            'route' => $route,
            'url' => route($route),
            'method' => $method,
            'link' => $isLink,
            'active' => $isLink && request()->routeIs($route),
        ];
    }
@endphp

@if ($resolved !== [])
    <nav {{ $attributes->class('ui-cluster') }} aria-label="{{ $label }}">
        @foreach ($resolved as $item)
            @if ($item['link'])
                <a class="ui-button ui-button--ghost ui-button--sm" href="{{ $item['url'] }}"
                    @if ($item['active']) aria-current="page" @endif
                    @if ($wireNavigate) wire:navigate @endif>{{ __($item['label']) }}</a>
            @else
                <form method="POST" action="{{ $item['url'] }}">
                    @csrf
                    @if ($item['method'] !== 'POST')
                        @method($item['method'])
                    @endif
                    <button type="submit" class="ui-button ui-button--ghost ui-button--sm">{{ __($item['label']) }}</button>
                </form>
            @endif
        @endforeach
    </nav>
@endif
