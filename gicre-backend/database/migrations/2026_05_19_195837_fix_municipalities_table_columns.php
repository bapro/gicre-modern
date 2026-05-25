<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // rename title_town -> name
        DB::statement('ALTER TABLE municipalities RENAME COLUMN title_town TO name');

        // rename province_id_town -> province_id
        DB::statement('ALTER TABLE municipalities RENAME COLUMN province_id_town TO province_id');
    }

    public function down(): void
    {
        DB::statement('ALTER TABLE municipalities RENAME COLUMN name TO title_town');

        DB::statement('ALTER TABLE municipalities RENAME COLUMN province_id TO province_id_town');
    }
};