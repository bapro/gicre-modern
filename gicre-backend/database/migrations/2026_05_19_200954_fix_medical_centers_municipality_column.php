<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement('
            ALTER TABLE medical_centers
            RENAME COLUMN province_id_town TO municipality_id
        ');
    }

    public function down(): void
    {
        DB::statement('
            ALTER TABLE medical_centers
            RENAME COLUMN municipality_id TO province_id_town
        ');
    }
};