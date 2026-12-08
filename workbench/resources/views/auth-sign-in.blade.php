<x-sui::layout variant="auth" title="Sign in · Simplest UI" theme="dark" theme-toggle>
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
                <h1 class="ui-card__title">Sign in</h1>
                <p>Welcome back. This is a visual example; no account is required.</p>
            </x-slot:header>
            <div class="ui-stack">
                <x-sui::input label="Email address" type="email" autocomplete="email" placeholder="you@example.com" />
                <x-sui::input label="Password" type="password" autocomplete="current-password" />
                <x-sui::checkbox label="Remember me" />
                <x-sui::button variant="primary">Sign in</x-sui::button>
                <p>New here? <a href="/demo/auth/register">Create an account</a>.</p>
            </div>
        </x-sui::card>
    </div>

    <x-slot:footer>
        <div class="workbench-auth-example">Workbench example only · No authentication is performed.</div>
    </x-slot:footer>
</x-sui::layout>
