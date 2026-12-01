<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'youth.index')->name('home');
Route::view('/youth', 'youth.index')->name('youth.app');

Route::view('dashboard', 'dashboard')->name('dashboard');

// لوحة الخدام (ضيف middleware الدخول والصلاحيات لما الباك إند يجهز)
Route::view('/admin', 'admin.index')->name('admin.home');   // ->middleware(['auth', 'role:servant,admin'])

require __DIR__.'/settings.php';
