<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('patients', function (Blueprint $table) {

            $table->renameColumn('amd_customer_id', 'adm_customer_id');
        });
    }

    public function down(): void
    {
        Schema::table('patients', function (Blueprint $table) {

            $table->renameColumn('adm_customer_id', 'amd_customer_id');
        });
    }
};