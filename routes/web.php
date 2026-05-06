<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\VendorController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ProductController::class, 'home'])->name('home');

Route::get('/products/{product:slug}', [ProductController::class, 'show'])
    ->name('products.show');
Route::get('/products', [ProductController::class, 'index'])
    ->name('products.index');

Route::controller(CartController::class)->group(function(){
    Route::get('/cart' , 'index')->name('cart.index');
    Route::post('/cart/add/{product}' , 'store')->name('cart.store');
    Route::put('/cart/{product}' , 'update')->name('cart.update');
    Route::delete('/cart/{product}' , 'destroy')->name('cart.destroy');
});

Route::middleware('auth')->group(function () {
    Route::post('/vendor', [VendorController::class, 'store'])->name('vendor.store');
    Route::get('/vendor/{vendor:user_id}', [VendorController::class, 'show'])->name('vendor.show');    
    Route::patch('/vendor', [VendorController::class, 'update'])->name('vendor.update');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
