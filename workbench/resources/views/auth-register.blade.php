<x-sui::layout variant="auth" title="Create account · Simplest UI" theme="dark" theme-toggle>
    <x-slot:logo>
        <div class="workbench-auth-example">
            <x-sui::brand href="/">@include('laravel-simplest-ui::partials.brand-logo')</x-sui::brand>
            <div class="ui-cluster">
                <a href="/demo" class="ui-button ui-button--ghost">← Back to workbench</a>
                <x-sui::theme-toggle />
            </div>
        </div>
    </x-slot:logo>

    <div class="workbench-auth-example">
        <x-sui::card>
            <x-slot:header>
                <h1 class="ui-card__title">Create account</h1>
                <p>Explore the registration layout. This example does not create accounts.</p>
            </x-slot:header>
            <div class="ui-stack">
                <x-sui::input label="Full name" autocomplete="name" placeholder="Your name" />
                <x-sui::input label="Email address" type="email" autocomplete="email" placeholder="you@example.com" />
                <x-sui::input label="Password" type="password" autocomplete="new-password" />
                <x-sui::checkbox label="I agree to the terms" />
                <x-sui::button variant="primary">Create account</x-sui::button>
                <p>Already have an account? <a href="/demo/auth/sign-in">Sign in</a>.</p>
            </div>
        </x-sui::card>
    </div>

    <x-slot:footer>
        <div class="workbench-auth-example">Workbench example only · No authentication is performed.</div>
    </x-slot:footer>
</x-sui::layout>
