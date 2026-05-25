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
        Schema::create('exequaturs', function (Blueprint $table) {
            $table->id();
             $table->string('name'); // Nom complet
            $table->string('exeq'); // Numéro d'exequatur (code)
            // On ajoute un index sur 'exeq' car avec 80 000 lignes, 
            // les recherches sur ce numéro seront beaucoup plus rapides.
            $table->index('exeq');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('exequaturs');
    }
};
