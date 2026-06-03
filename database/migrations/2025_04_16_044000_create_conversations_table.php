<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('conversations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_one_id');
            $table->unsignedBigInteger('user_two_id');
            $table->unsignedBigInteger('order_id')->nullable();
            $table->timestamps();

            $table->unique(['user_one_id', 'user_two_id', 'order_id'], 'conversations_unique');
            $table->foreign('order_id')->references('id')->on('orders')->onDelete('cascade');
            $table->foreign('user_one_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('user_two_id')->references('id')->on('users')->onDelete('cascade');
        });
        DB::table('conversations')->insert([
            'id' => '1',
            'user_one_id' => '2',
            'user_two_id' => '1',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('conversations')->insert([
            'id' => '2',
            'user_one_id' => '2',
            'user_two_id' => '3',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('conversations')->insert([
            'id' => '3',
            'user_one_id' => '2',
            'user_two_id' => '4',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('conversations');
    }
};
