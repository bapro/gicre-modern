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
        Schema::table('appointments', function (Blueprint $table) {

            // NEC snapshot
            $table->string('nec')->nullable()->after('id');

            // specialty snapshot
            $table->foreignId('specialty_id')
                ->nullable()
                ->after('center_id')
                ->constrained('specialties')
                ->nullOnDelete();

            // whatsapp notification
            $table->boolean('whatsapp_sent')
                ->default(false)
                ->after('google_event_id');

            // cancellation audit
            $table->timestamp('cancelled_at')
                ->nullable()
                ->after('whatsapp_sent');

            $table->foreignId('cancelled_by')
                ->nullable()
                ->after('cancelled_at')
                ->constrained('users')
                ->nullOnDelete();

            // update audit
            $table->foreignId('updated_by')
                ->nullable()
                ->after('created_by')
                ->constrained('users')
                ->nullOnDelete();

            // indexes
            $table->index('appointment_date');
            $table->index('doctor_id');
            $table->index('center_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('appointments', function (Blueprint $table) {

            $table->dropForeign(['specialty_id']);
            $table->dropForeign(['cancelled_by']);
            $table->dropForeign(['updated_by']);

            $table->dropColumn([
                'nec',
                'specialty_id',
                'whatsapp_sent',
                'cancelled_at',
                'cancelled_by',
                'updated_by'
            ]);
        });
    }
};
