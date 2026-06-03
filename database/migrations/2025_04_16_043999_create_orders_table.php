<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Заказчик
            $table->foreignId('service_id')->constrained()->onDelete('cascade'); // Услуга
            $table->foreignId('freelancer_id')->constrained('users')->onDelete('cascade'); // Фрилансер
            $table->decimal('price', 10, 2); // Цена заказа
            $table->string('status', 25)->default('Выполняется'); // Статус: pending, accepted, completed, cancelled
            $table->text('details')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};