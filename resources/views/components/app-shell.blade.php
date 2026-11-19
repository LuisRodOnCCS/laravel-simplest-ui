@props([
    'variant' => 'app',
    'title' => config('app.name'),
    'mark' => null,
    'landmark' => 'div',
    'mainId' => null,
])

@php
    if (! in_array($variant, ['app', 'auth'], true)) {
        throw new InvalidArgumentException('The app shell variant must be app or auth.');
    }

    if (! in_array($landmark, ['main', 'div'], true)) {
        throw new InvalidArgumentException('The app shell landmark must be main or div.');
    }

    $brandText = $attributes->get('brand', config('app.name'));
    $resolvedMark = $mark ?? Illuminate\Support\Str::upper(Illuminate\Support\Str::substr((string) $brandText, 0, 1));
    $showSidebar = $attributes->get('sidebar', true);
    $shellAttributes = $attributes->except(['brand', 'sidebar']);
    $brandSlot = $__laravel_slots['brand'] ?? null;
    $sidebarSlot = $__laravel_slots['sidebar'] ?? null;
@endphp

@include('laravel-simplest-ui::partials.shell')
