<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {

            $table->foreignId('account_plan_id')
                ->nullable()
                ->after('role')
                ->constrained('doctor_account_plans')
                ->nullOnDelete();

            $table->boolean('plan_free')
                ->default(false)
                ->after('account_plan_id');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {

            $table->dropForeign(['account_plan_id']);

            $table->dropColumn([
                'account_plan_id',
                'plan_free'
            ]);
        });
    }
};