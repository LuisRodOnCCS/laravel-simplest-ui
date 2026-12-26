@props([
    'title' => config('app.name'),
    'variant' => 'app',
    'mark' => null,
    'lang' => null,
    'dir' => null,
    'theme' => null,
    'mobileNavigation' => false,
    'sidebarMode' => 'sticky',
    'headerSticky' => false,
    'headerFloating' => true,
    'navigationLabel' => null,
    'openNavigationLabel' => null,
    'closeNavigationLabel' => null,
    'skipLabel' => null,
    'themeToggle' => false,
    'accountLinks' => false,
    'showBar' => true,
    'alertsCollapsible' => true,
])

@php
    $lang = str_replace('_', '-', $lang ?? app()->getLocale());
    $language = strtolower(explode('-', $lang)[0]);
    $dir = $dir ?? (in_array($language, ['ar', 'fa', 'he', 'ur'], true) ? 'rtl' : 'ltr');
    $theme = $theme ?? config('laravel-simplest-ui.theme', 'light');
    $navigationLabel ??= __('laravel-simplest-ui::components.layout.navigation');
    $openNavigationLabel ??= __('laravel-simplest-ui::components.layout.open_navigation');
    $closeNavigationLabel ??= __('laravel-simplest-ui::components.layout.close_navigation');
    $skipLabel ??= __('laravel-simplest-ui::components.layout.skip_link');
    $brandText = $attributes->get('brand', config('app.name'));
    $showSidebar = $attributes->boolean('sidebar', true);
    $mobileNavigation = filter_var($mobileNavigation, FILTER_VALIDATE_BOOLEAN);
    $headerSticky = filter_var($headerSticky, FILTER_VALIDATE_BOOLEAN);
    $headerFloating = filter_var($headerFloating, FILTER_VALIDATE_BOOLEAN);
    $themeToggle = filter_var($themeToggle, FILTER_VALIDATE_BOOLEAN);
    $accountLinks = filter_var($accountLinks, FILTER_VALIDATE_BOOLEAN);
    $showBar = filter_var($showBar, FILTER_VALIDATE_BOOLEAN);
    $alertsCollapsible = filter_var($alertsCollapsible, FILTER_VALIDATE_BOOLEAN);
    $brandSlot = $__laravel_slots['brand'] ?? null;
    $sidebarSlot = $__laravel_slots['sidebar'] ?? null;
    $barSlot = $__laravel_slots['bar'] ?? null;
@endphp
<!DOCTYPE html>
<html lang="{{ $lang }}" dir="{{ $dir }}" data-theme="{{ $theme }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }}</title>
    @if ($themeToggle)
        @suiTheme
    @endif
    @suiStyles
    @stack('sui-styles')
    {{ $head ?? '' }}
</head>
<body>
    <a class="ui-skip-link" href="#sui-main-content" tabindex="0">{{ $skipLabel }}</a>
    <x-sui::app-shell :variant="$variant" :title="$title" :brand="$brandText" :mark="$mark" :sidebar="$showSidebar" :sidebar-mode="$sidebarMode" :mobile-navigation="$mobileNavigation" :header-sticky="$headerSticky" :header-floating="$headerFloating" :navigation-label="$navigationLabel" :open-navigation-label="$openNavigationLabel" :close-navigation-label="$closeNavigationLabel" :theme-toggle="$themeToggle" :account-links="$accountLinks" :show-bar="$showBar" :alerts-collapsible="$alertsCollapsible" landmark="main" main-id="sui-main-content">
        @isset($barSlot)
            <x-slot:bar>{{ $barSlot }}</x-slot:bar>
        @endisset
        @isset($alerts)
            <x-slot:alerts>{{ $alerts }}</x-slot:alerts>
        @endisset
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
