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
        Schema::table('boards', function (Blueprint $table) {
            // Drop old simple indexes if they exist (depending on previous state)
            // But we'll just add the new ones.
            $table->fulltext(['name', 'designation', 'description']);
            $table->index(['status', 'created_at']);
        });

        Schema::table('clients', function (Blueprint $table) {
            $table->fulltext('name');
            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('boards', function (Blueprint $table) {
            $table->dropFullText(['name', 'designation', 'description']);
            $table->dropIndex(['status', 'created_at']);
        });

        Schema::table('clients', function (Blueprint $table) {
            $table->dropFullText(['name']);
            $table->dropIndex(['status', 'created_at']);
        });
    }
};
