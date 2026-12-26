<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

Route::view('/', 'layout-preview')->name('home');
Route::view('/demo', 'demo')->name('workbench.demo');

Route::view('/demo/auth/sign-in', 'auth-sign-in')->name('login');
Route::view('/demo/auth/register', 'auth-register')->name('register');
Route::view('/demo/no-sidebar', 'no-sidebar');
Route::view('/demo/nested-flow', 'nested-flow');
