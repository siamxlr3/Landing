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
        Schema::create('boards', function (Blueprint $blueprint) {
            $blueprint->id();
            $blueprint->string('name');
            $blueprint->string('designation');
            $blueprint->text('description')->nullable();
            $blueprint->string('primary_focus')->nullable();
            $blueprint->string('image')->nullable();
            $blueprint->string('status')->default('active');
            $blueprint->timestamps();

            // Production-grade indexes for 1M+ records
            $blueprint->fulltext(['name', 'designation', 'description']);
            $blueprint->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('boards');
    }
};
