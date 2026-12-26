<?php

declare(strict_types=1);

return [

    /*
    |--------------------------------------------------------------------------
    | Layout
    |--------------------------------------------------------------------------
    |
    | The view consumers extend when they use `@extends`. Publish the views and
    | point this at your own layout to customise the shell for your application.
    |
    */

    'layout' => 'laravel-simplest-ui::layouts.app',

    /*
    |--------------------------------------------------------------------------
    | Assets
    |--------------------------------------------------------------------------
    |
    | `host` loads the compiled assets through the host application's Vite
    | entrypoints. `package` loads the precompiled assets published to
    | `public/vendor/laravel-simplest-ui`.
    |
    */

    'assets' => [
        'mode' => 'host',
        'vite' => ['resources/css/simplest-ui.css', 'resources/js/simplest-ui.js'],
    ],

    'theme' => 'light',

    /*
    |--------------------------------------------------------------------------
    | Navigation
    |--------------------------------------------------------------------------
    |
    | `auto` adds `wire:navigate` to the package's internal links only when
    | Livewire is installed (app()->bound('livewire')). `always` forces the
    | attribute and `never` disables it. Components accept a `navigate` prop to
    | override this per instance.
    |
    */

    'navigation' => [
        'navigate' => 'auto',
    ],

    /*
    |--------------------------------------------------------------------------
    | Account links
    |--------------------------------------------------------------------------
    |
    | Opt-in links for `x-sui::account-links`. Entries can be a label/route
    | string, an array with a route, or a list entry with label, route,
    | optional method, guard and when (auth|guest). Missing routes, guards or
    | visibility conditions are skipped. Enable the component with the
    | layout's `account-links` option.
    |
    */

    'account' => [
        'links' => [
            // 'Login' => 'login',
            // 'Register' => 'register',
        ],
    ],

];
