<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;

Route::view('/first', 'livewire-fixture::page', ['page' => 'first']);
Route::view('/second', 'livewire-fixture::page', ['page' => 'second']);
Route::view('/plain', 'livewire-fixture::plain');
Route::view('/guidance', 'livewire-fixture::guidance');
