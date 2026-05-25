<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('doctor_center');
    }

    public function down(): void
    {
        Schema::create('doctor_center', function (Blueprint $table) {

            $table->id();

            $table->foreignId('doctor_id')
                ->constrained('users')
                ->onDelete('cascade');

            $table->foreignId('center_id')
                ->constrained('medical_centers')
                ->onDelete('cascade');

            $table->enum('center_role', [
                'doctor',
                'center_admin'
            ])->default('doctor');

            $table->timestamps();
        });
    }
};