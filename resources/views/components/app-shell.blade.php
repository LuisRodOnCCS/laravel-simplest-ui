@props([
    'variant' => 'app',
    'title' => config('app.name'),
    'mark' => null,
    'landmark' => 'div',
    'mainId' => null,
    'mobileNavigation' => false,
    'sidebarMode' => 'sticky',
    'headerSticky' => false,
    'headerFloating' => false,
    'navigationLabel' => 'Navigation',
    'openNavigationLabel' => 'Open navigation',
    'closeNavigationLabel' => 'Close navigation',
])

@php
    if (! in_array($variant, ['app', 'auth'], true)) {
        throw new InvalidArgumentException('The app shell variant must be app or auth.');
    }

    if (! in_array($landmark, ['main', 'div'], true)) {
        throw new InvalidArgumentException('The app shell landmark must be main or div.');
    }

    if (! in_array($sidebarMode, ['sticky', 'scroll', 'static'], true)) {
        throw new InvalidArgumentException('The sidebar mode must be sticky, scroll or static.');
    }

    $brandText = $attributes->get('brand', config('app.name'));
    $resolvedMark = $mark ?? Illuminate\Support\Str::upper(Illuminate\Support\Str::substr((string) $brandText, 0, 1));
    $showSidebar = $attributes->get('sidebar', true);
    $shellAttributes = $attributes->except(['brand', 'sidebar']);
    $brandSlot = $__laravel_slots['brand'] ?? null;
    $sidebarSlot = $__laravel_slots['sidebar'] ?? null;
    $barSlot = $__laravel_slots['bar'] ?? null;
    $responsiveNavigation = filter_var($mobileNavigation, FILTER_VALIDATE_BOOLEAN) && $showSidebar && isset($sidebarSlot) && $variant === 'app';
    $floatingHeader = filter_var($headerFloating, FILTER_VALIDATE_BOOLEAN);
    $stickyHeader = $floatingHeader || filter_var($headerSticky, FILTER_VALIDATE_BOOLEAN);
    $navigationId = 'sui-navigation-'.Illuminate\Support\Str::lower(Illuminate\Support\Str::random(12));
@endphp

@include('laravel-simplest-ui::partials.shell')
