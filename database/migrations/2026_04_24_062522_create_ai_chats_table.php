<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ai_chats', function (Blueprint $table) {
            $table->id();
            $table->string('session_id')->index(); // For grouping conversations
            $table->text('user_message');
            $table->text('ai_response');
            $table->string('context')->nullable()->index(); // e.g., 'about', 'service'
            $table->timestamps();

            // Production-grade fulltext search on messages
            $table->fulltext(['user_message', 'ai_response']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ai_chats');
    }
};
