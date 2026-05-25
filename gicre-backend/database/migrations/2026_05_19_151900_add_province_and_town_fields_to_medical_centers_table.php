<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('medical_centers', function (Blueprint $table) {
            // Modifier la colonne phone pour la rendre NOT NULL
            $table->string('phone')->nullable(false)->change();
            
            // Modifier la colonne rnc pour la rendre NOT NULL
            $table->string('rnc')->nullable(false)->change();
            
            // Ajouter les clés étrangères
            $table->foreignId('province_id')
                  ->nullable()
                  ->after('api_connection_name')
                  ->constrained()
                  ->nullOnDelete();
                  
            $table->foreignId('province_id_town')
                  ->nullable()
                  ->after('province_id')
                  ->constrained('municipalities', 'id_town')
                  ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('medical_centers', function (Blueprint $table) {
            // Supprimer les clés étrangères d'abord
            $table->dropForeign(['province_id']);
            $table->dropForeign(['province_id_town']);
            
            // Supprimer les colonnes
            $table->dropColumn(['province_id', 'province_id_town']);
            
            // Revenir à l'ancien état (nullable)
            $table->string('phone')->nullable()->change();
            $table->string('rnc')->nullable()->change();
        });
    }
};