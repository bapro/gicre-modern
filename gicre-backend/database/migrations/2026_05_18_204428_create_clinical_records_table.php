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
    Schema::create('clinical_records', function (Blueprint $table) {

        $table->id();

        // Core relation
        $table->foreignId('appointment_id')
            ->constrained('appointments')
            ->cascadeOnDelete();

        $table->foreignId('patient_id')
            ->constrained('patients')
            ->cascadeOnDelete();

        $table->foreignId('doctor_id')
            ->constrained('users')
            ->cascadeOnDelete();

        $table->foreignId('center_id')
            ->constrained('medical_centers')
            ->cascadeOnDelete();

        $table->foreignId('specialty_id')
            ->nullable()
            ->constrained('specialties')
            ->nullOnDelete();

        // Main medical data
        $table->longText('chief_complaint')->nullable();

        $table->longText('current_illness')->nullable();

        $table->longText('clinical_conclusion')->nullable();

        // Record status
        $table->enum('status', [
            'draft',
            'completed',
            'signed',
            'locked'
        ])->default('draft');

        // Doctor signature
        $table->string('doctor_signature')->nullable();

        $table->timestamp('signed_at')->nullable();

        $table->timestamp('locked_at')->nullable();

        // Audit
        $table->foreignId('created_by')
            ->nullable()
            ->constrained('users')
            ->nullOnDelete();

        $table->foreignId('updated_by')
            ->nullable()
            ->constrained('users')
            ->nullOnDelete();

        $table->timestamps();

        // Important indexes
        $table->index('appointment_id');
        $table->index('patient_id');
        $table->index('doctor_id');
        $table->index('center_id');
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clinical_records');
    }
};
