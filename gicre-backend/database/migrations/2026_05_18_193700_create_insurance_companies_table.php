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
        Schema::create('insurance_companies', function (Blueprint $table) {
            $table->id();
            $table->string('title', 50);
            $table->string('logo', 100);
            $table->integer('rnc');
            $table->string('tel', 25);
            $table->string('email', 100);
            $table->string('direccion', 200);
            $table->foreignId('inserted_by')
                  ->nullable()
                  ->constrained('users')
                  ->nullOnDelete();
            $table->foreignId('updated_by')
                  ->nullable()
                  ->constrained('users')
                  ->nullOnDelete();
            $table->timestamp('inserted_time')->useCurrent();
            $table->timestamp('updated_time')->useCurrent()->useCurrentOnUpdate();
            $table->boolean('activate')->default(true);
            $table->text('AMDInusranceID')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('insurance_companies');
    }
};
