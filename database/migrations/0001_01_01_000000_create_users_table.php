<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name', 45);
            $table->string('email', 60)->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('profession', 45);
            $table->enum('role', ['freelancer', 'admin']);
            $table->text('description')->nullable();
            $table->string('country', 45);
            $table->string('city', 45);
            $table->string('img', 255)->default('/img/service/users/avatar.svg')->nullable();
            $table->boolean('is_blocked')->default(false);;

            
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
        DB::table('users')->insert([
            'id' => '1',
            'name' => 'Администратор',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('admin'),
            'role' => 'admin',
            'profession' => 'Web-разработчик',
            'description' => 'Taken Lorem Ipsum to the next level with our HTML-Ipsum tool. As you can see, this Lorem Ipsum is tailor-made for websites and other online projects that are based in HTML. Most web design projects use Lorem Ipsum excerpts to begin with, but you always have to spend an annoying extra minute or two formatting it properly for the web',
            'country' => 'Россия',
            'city' => 'Москва',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('users')->insert([
            'id' => '2',
            'name' => 'Тех поддержка',
            'email' => 'suppot@gmail.com',
            'password' => Hash::make('suppot'),
            'role' => 'admin',
            'profession' => 'Тех поддержка',
            'description' => 'Taken Lorem Ipsum to the next level with our HTML-Ipsum tool. As you can see, this Lorem Ipsum is tailor-made for websites and other online projects that are based in HTML. Most web design projects use Lorem Ipsum excerpts to begin with, but you always have to spend an annoying extra minute or two formatting it properly for the web',
            'country' => 'Россия',
            'city' => 'Москва',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('users')->insert([
            'id' => '3',
            'name' => 'Пользователь',
            'email' => 'admins@gmail.com',
            'password' => Hash::make('admin'),
            'role' => 'freelancer',
            'profession' => 'design',
            'description' => 
            '
            Привет друзья, Меня зовут Пользователь, если вы хотите, что бы Ваш сайт выделялся среди других и продавал тогда Вам нужен именно Я. При работе со мной вы получаете качественный, уникальный и продающий сайт или страницу сайта. Я всегда готов предложить вам свежий взгляд, а так же выслушать ваши пожелания, что бы реализовать их в макете. Все правки которые возникают в процессе работы и после нее оперативно устраняются, вам не придется искать меня, так как я постоянно на связи И всегда ГОТОВ помочь (количество правок неограниченно) У меня есть три вида опций , но если вам этого мало, вы всегда можете добавить еще , стоимость одного дополнительного блока составляет 6000 рублей Мною также может быть разработан любой адаптив к сайту, но эта услуга оплачивается отдельно, вы можете ознакомиться с ценами у меня на странице.
            ',
            'country' => 'Россия',
            'city' => 'Москва',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('users')->insert([
            'id' => '4',
            'name' => 'Андрей',
            'email' => 'andrey@gmail.com',
            'password' => Hash::make('admin'),
            'role' => 'freelancer',
            'profession' => 'Web-разработчик',
            'description' => 'Профессиональная разработка и продвижение интернет-магазинов, разработка сайтов на Laravel. Опыт более 10 лет.
            CSS, HTML, PHP, JAVASCRIPT, REACT
            ︎Разработка интернет-магазинов на Laravel продвижение интернет-магазинов и сайтов на Opencart и Laravel.
            ︎Разработка информационных сайтов, лендингов на Laravel.
            ︎Установка любых шаблонов и модулей Opencart, ocStore.
            ︎Установка любых плагинов на Laravel.
            Продвижение интернет-магазинов и сайтов в Яндексе.
            ︎Выведение в ТОП по ключевым запросам.
            ︎Улучшение поведенческих факторов.
            ︎Ссылки.
            ︎Добавление в Яндекс webmaster, Google search console, Bing, Mail.
            ︎Внутренняя сео оптимизация, написание и заполнение meta-тегов, правильный robots.txt для вашего сайта, htaccess, sitemap.
            ︎Комплексная разработка интернет магазинов
            ︎Поддержка функционирующих интернет-магазинов
            ︎Разработка индивидуальных модулей
            ︎Интеграция магазина с различными сервисами
            ︎Перевод магазина на https
            ︎Доработка системы под любые нужды и другие работы
            И многое другое',
            'country' => 'Россия',
            'city' => 'Иркутск',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
