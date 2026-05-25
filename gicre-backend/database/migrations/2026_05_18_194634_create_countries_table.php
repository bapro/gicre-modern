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
        Schema::create('countries', function (Blueprint $table) {
            $table->id(); // Primary key auto increment
            $table->char('iso2', 2)->nullable();
            $table->string('short_name', 80);
            $table->string('long_name', 80);
            $table->char('iso3', 3)->nullable();
            $table->string('numcode', 6)->nullable();
            $table->string('un_member', 12)->nullable();
            $table->string('calling_code', 8)->nullable();
            $table->string('cctld', 5)->nullable();
            $table->timestamps(); // created_at and updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('countries');
    }
};
