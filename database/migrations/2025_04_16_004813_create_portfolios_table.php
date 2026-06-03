<?php

Use Illuminate\Database\Migrations\Migration;
Use Illuminate\Database\Schema\Blueprint;
Use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
return new class extends Migration

{
    Public function up()
    {
        Schema::create('portfolios', function (Blueprint $table) {
            $table->id();
            $table->string('title', 45);
            $table->string('image')->nullable(); 
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });
        DB::table('portfolios')->insert([
            'id' => 1,
            'user_id' => '3',
            'title' => 'Портфолио 1',
            'image' => '/img/portfolio/1/img.webp',
        ]);
        DB::table('portfolios')->insert([
            'id' => 2,
            'user_id' => '3',
            'title' => 'Портфолио 2',
            'image' => '/img/portfolio/1/img2.webp',
        ]);
        DB::table('portfolios')->insert([
            'id' => 3,
            'user_id' => '3',
            'title' => 'Портфолио 3',
            'image' => '/img/portfolio/1/img3.webp',
        ]);
        // 
        DB::table('portfolios')->insert([
            'id' => 4,
            'user_id' => '4',
            'title' => 'Портфолио 1',
            'image' => '/img/portfolio/1/img.webp',
        ]);
        DB::table('portfolios')->insert([
            'id' => 5,
            'user_id' => '4',
            'title' => 'Портфолио 2',
            'image' => '/img/portfolio/1/img2.webp',
        ]);
        DB::table('portfolios')->insert([
            'id' => 6,
            'user_id' => '4',
            'title' => 'Портфолио 3',
            'image' => '/img/portfolio/1/img3.webp',
        ]);
    }

    Public function down()
    {
        Schema::dropIfExists('portfolios');
    }
};

