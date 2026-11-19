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

];
