<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('demo');
});

Route::view('/demo/auth/sign-in', 'auth-sign-in');
Route::view('/demo/auth/register', 'auth-register');
Route::view('/demo/no-sidebar', 'no-sidebar');
