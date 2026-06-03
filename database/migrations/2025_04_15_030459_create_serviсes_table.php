<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->onDelete('cascade');
            $table->string('title', 45);
            $table->text('description')->nullable();
            $table->decimal('price', 10, 2);
            $table->json('images')->nullable();
            $table->string('category', 45);
            $table->float('rating')->nullable()->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
        DB::table('services')->insert([
            'id' => '1',
            'user_id' => '3',
            'title' => 'Дизайн любой страницы сайта + бонусы',
            'description' => '
            Создание Landing Page под ключ с нуля + красивый дизайн. Landing Page – для быстрых решений. Landing Page – это одностраничный сайт и одновременно входная точка в воронку продаж. Я создам продающий дизайн, помогающий превратить переход по ссылке в прибыль для вашего бизнеса. Соблюдая простые этапы моей работы, создание сайта превратится в простой и эффективный инструмент для вашего бизнеса.',
            'price' => '20000',
            'images' => '
            "[\"\\/img\\/services\\/1\\/img.webp\",\"\\/img\\/services\\/1\\/img2.webp\",\"\\/img\\/services\\/1\\/img3.webp\"]"
            ',
            'category' => 'design',
            'rating' => 5,
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('services')->insert([
            'id' => '2',
            'user_id' => '4',
            'title' => 'Разработаю сайт на Laravel react',
            'description' => 'Создам сайт для вашей компании с вашим дизайном! Сайт-визитка - отличный способ рассказать о своей компании или раскрыть секреты вашего нового проекта будущим клиентам. Закажите сайт на WordPress, который впоследствии вы сами сможете дополнять нужными материалами. Обойдёмся без копий и заезженных шаблонов - сайт создаётся с нуля по вашим пожеланиям! Сайт будет установлен мной на ваш хостинг. В итоге вы получите свой уникальный, адаптивный сайт, полностью готовый к работе и дальнейшему развитию!',
            'price' => '10000',
            'images' => '
            "[\"\\/img\\/services\\/2\\/img.webp\",\"\\/img\\/services\\/2\\/img2.webp\",\"\\/img\\/services\\/2\\/img3.webp\"]"',
            'category' => 'web',
            'rating' => 5,
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }



    public function down(): void
    {
        Schema::dropIfExists('services'); // Исправлена опечатка: servises -> services
    }
};
