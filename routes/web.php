<?php

use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ChatController;
use App\Http\Middleware\CheckRole;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home', [
        'auth' => auth()->user() ? ['user' => auth()->user()] : ['user' => null],
        'canResetPassword' => Route::has('password.request'),
    ]);
})->name('/');

Route::middleware(['auth', 'verified'])->group(function () {


    Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
    Route::get('/services/create', [ServiceController::class, 'create'])->name('services.create');
    Route::post('/services', [ServiceController::class, 'store'])->name('services.store');
    Route::get('/services/{service}/edit', [ServiceController::class, 'edit'])->name('services.edit');
    
    Route::put('/services/{service}', [ServiceController::class, 'update'])->name('services.update');
    Route::delete('/services/{service}', [ServiceController::class, 'destroy'])->name('services.destroy');
    Route::post('/services/{service}/order', [ServiceController::class, 'order'])->name('services.order');

    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');
    Route::delete('/orders/{order}', [OrderController::class, 'destroy'])->name('order.destroy');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');

    Route::get('/portfolio', [PortfolioController::class, 'create'])->name('portfolio.create');
    Route::post('/portfolio', [PortfolioController::class, 'store'])->name('orders.store');
    Route::delete('/portfolio/{portfolio}', [PortfolioController::class, 'destroy'])
        ->middleware('auth')
        ->name('portfolio.destroy');
});


Route::middleware(['auth'])->group(function () {
    Route::get('/chats', [ChatController::class, 'index']);
    Route::post('/chats', [ChatController::class, 'store'])->name('chats.store');
    Route::get('/chats/{chat}', [ChatController::class, 'show'])->name('chats.show');
    Route::post('/chats/{chat}/messages', [ChatController::class, 'send'])->name('chats.send');
});


Route::get('/services/search', [ServiceController::class, 'search'])->name('services.search');
Route::get('/services/{service}', [ServiceController::class, 'show'])->name('services.show');

Route::middleware(['auth', CheckRole::class . ':admin'])->group(function () {
    Route::get('/admins', [AdminController::class, 'index'])->name('admins');
    Route::delete('/admin/users/{user}', [ProfileController::class, 'destroy'])->name('admin.users.destroy');
    Route::put('/admin/users/{user}/block', [ProfileController::class, 'block'])->name('admin.users.block');
});

require __DIR__ . '/auth.php';
