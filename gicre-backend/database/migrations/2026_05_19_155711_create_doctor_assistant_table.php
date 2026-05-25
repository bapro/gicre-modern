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
    Schema::create('doctor_assistant', function (Blueprint $table) {

        $table->id();

        $table->foreignId('doctor_id')
            ->constrained('users')
            ->onDelete('cascade');

        $table->foreignId('assistant_id')
            ->constrained('users')
            ->onDelete('cascade');

        // IMPORTANT: scope centre (sécurité)
        $table->foreignId('center_id')
            ->constrained('medical_centers')
            ->onDelete('cascade');

        $table->boolean('active')->default(true);

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('doctor_assistant');
    }
};
