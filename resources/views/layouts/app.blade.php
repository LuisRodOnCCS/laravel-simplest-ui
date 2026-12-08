<x-sui::layout
    :title="trim($__env->yieldContent('title', config('app.name')))"
    :variant="$suiLayout['variant'] ?? 'app'"
    :brand="$suiLayout['brand'] ?? config('app.name')"
    :mark="$suiLayout['mark'] ?? null"
    :sidebar="$suiLayout['sidebar'] ?? true"
    :sidebar-mode="$suiLayout['sidebarMode'] ?? 'sticky'"
    :mobile-navigation="$suiLayout['mobileNavigation'] ?? false"
    :header-sticky="$suiLayout['headerSticky'] ?? false"
    :header-floating="$suiLayout['headerFloating'] ?? false"
    :navigation-label="$suiLayout['navigationLabel'] ?? null"
    :open-navigation-label="$suiLayout['openNavigationLabel'] ?? null"
    :close-navigation-label="$suiLayout['closeNavigationLabel'] ?? null"
    :skip-label="$suiLayout['skipLabel'] ?? null"
    :theme-toggle="$suiLayout['themeToggle'] ?? false"
    :account-links="$suiLayout['accountLinks'] ?? false"
    :alerts-collapsible="$suiLayout['alertsCollapsible'] ?? true"
    :lang="$suiLayout['lang'] ?? null"
    :dir="$suiLayout['dir'] ?? null"
    :theme="$suiLayout['theme'] ?? null"
>
    @hasSection('head')
        <x-slot:head>@yield('head')</x-slot:head>
    @endif
    @hasSection('brand')
        <x-slot:brand>@yield('brand')</x-slot:brand>
    @endif
    @hasSection('logo')
        <x-slot:logo>@yield('logo')</x-slot:logo>
    @endif
    @hasSection('bar')
        <x-slot:bar>@yield('bar')</x-slot:bar>
    @endif
    @hasSection('alerts')
        <x-slot:alerts>@yield('alerts')</x-slot:alerts>
    @endif
    @hasSection('sidebar')
        <x-slot:sidebar>@yield('sidebar')</x-slot:sidebar>
    @endif
    @hasSection('controls')
        <x-slot:controls>@yield('controls')</x-slot:controls>
    @endif
    @hasSection('footer')
        <x-slot:footer>@yield('footer')</x-slot:footer>
    @endif
    @hasSection('scripts')
        <x-slot:scripts>@yield('scripts')</x-slot:scripts>
    @endif
    @yield('content')
</x-sui::layout>
