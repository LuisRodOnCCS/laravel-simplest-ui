<x-sui::layout title="Getting started · Simplest UI" brand="Simplest UI" theme-toggle account-links mobile-navigation header-floating>
    <x-slot:brand>
        <x-sui::brand href="/">@include('laravel-simplest-ui::partials.brand-logo')</x-sui::brand>
    </x-slot:brand>
    <x-slot:sidebar>
        <x-sui::nav label="Getting started">
            <x-sui::nav-group-title>Start</x-sui::nav-group-title>
            <x-sui::nav-item href="/" active>Overview</x-sui::nav-item>
            <x-sui::nav-item href="/demo">Component demo</x-sui::nav-item>
            <x-sui::nav-item href="/demo/auth/sign-in">Sign in example</x-sui::nav-item>
            <x-sui::nav-item href="/demo/no-sidebar">Without sidebar</x-sui::nav-item>
            <x-sui::nav-item href="/demo/nested-flow">Nested overlay flow</x-sui::nav-item>
        </x-sui::nav>
    </x-slot:sidebar>

    <div class="ui-stack">
        <x-sui::alert variant="success" title="This is the shared layout">
            This page is one <code>x-sui::layout</code> with ordinary content: the header, sidebar,
            skip link and main landmark come from the package. The full component catalog lives in
            the demo.
        </x-sui::alert>

        <x-sui::card title="Three steps to a page">
            <div class="ui-stack">
                <p><strong>1.</strong> Install the Composer package, and in <code>host</code> mode also
                    the npm core.</p>
                <p><strong>2.</strong> Load Simplest UI once, through your Vite entries or the published
                    package assets, never both.</p>
                <p><strong>3.</strong> Wrap the page in <code>x-sui::layout</code> and pass a sidebar,
                    controls and footer as slots.</p>

                <div class="ui-cluster">
                    <x-sui::button href="/demo" variant="primary">Open the component demo</x-sui::button>
                    <x-sui::button href="/demo/auth/sign-in" variant="ghost">See the auth variant</x-sui::button>
                </div>
            </div>
        </x-sui::card>

        <x-sui::card title="What the layout already provides">
            <div class="ui-grid ui-grid--auto">
                <x-sui::stat label="Navigation" value="Sidebar" hint="Sticky on desktop, drawer on mobile" />
                <x-sui::stat label="Theme" value="Toggle" hint="Persisted, follows the system by default" />
                <x-sui::stat label="Accessibility" value="Skip link" hint="One main landmark and labelled seats" />
            </div>
        </x-sui::card>
    </div>

    <x-slot:footer>
        <div class="ui-stack">
            <strong>Simplest UI</strong>
            <span>Layout preview</span>
        </div>
        <div class="ui-stack">
            <a href="/demo">Component demo</a>
            <a href="/demo/auth/sign-in">Sign in example</a>
        </div>
        <span>MIT · Built with Simplest UI</span>
    </x-slot:footer>
</x-sui::layout>
