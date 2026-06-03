<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('chats', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('conversation_id');
            $table->foreign('conversation_id')->references('id')->on('conversations')->onDelete('cascade');
            $table->timestamps();
        });

        DB::table('chats')->insert([
            [
                'conversation_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'conversation_id' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'conversation_id' => 3,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('chats');
    }
};