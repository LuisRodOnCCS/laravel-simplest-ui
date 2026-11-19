@props([
    'title' => config('app.name'),
    'variant' => 'app',
    'mark' => null,
    'lang' => null,
    'dir' => null,
    'theme' => null,
])

@php
    $lang = str_replace('_', '-', $lang ?? app()->getLocale());
    $language = strtolower(explode('-', $lang)[0]);
    $dir = $dir ?? (in_array($language, ['ar', 'fa', 'he', 'ur'], true) ? 'rtl' : 'ltr');
    $theme = $theme ?? config('laravel-simplest-ui.theme', 'light');
    $brandText = $attributes->get('brand', config('app.name'));
    $showSidebar = $attributes->get('sidebar', true);
    $brandSlot = $__laravel_slots['brand'] ?? null;
    $sidebarSlot = $__laravel_slots['sidebar'] ?? null;
@endphp
<!DOCTYPE html>
<html lang="{{ $lang }}" dir="{{ $dir }}" data-theme="{{ $theme }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }}</title>
    @suiStyles
    @stack('sui-styles')
    {{ $head ?? '' }}
</head>
<body>
    <a class="ui-skip-link" href="#sui-main-content" tabindex="0">Skip to content</a>
    <x-sui::app-shell :variant="$variant" :title="$title" :brand="$brandText" :mark="$mark" :sidebar="$showSidebar" landmark="main" main-id="sui-main-content">
        @isset($brandSlot)
            <x-slot:brand>{{ $brandSlot }}</x-slot:brand>
        @endisset
        @isset($sidebarSlot)
            <x-slot:sidebar>{{ $sidebarSlot }}</x-slot:sidebar>
        @endisset
        @isset($controls)
            <x-slot:controls>{{ $controls }}</x-slot:controls>
        @endisset
        @isset($logo)
            <x-slot:logo>{{ $logo }}</x-slot:logo>
        @endisset
        @isset($footer)
            <x-slot:footer>{{ $footer }}</x-slot:footer>
        @endisset
        {{ $slot }}
    </x-sui::app-shell>
    @suiScripts
    @stack('sui-scripts')
    {{ $scripts ?? '' }}
</body>
</html>
