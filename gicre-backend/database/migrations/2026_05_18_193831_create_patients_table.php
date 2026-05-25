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
        Schema::create('patients', function (Blueprint $table) {

            $table->id();

            // Basic identity
            $table->string('first_name');
            $table->string('last_name');
            $table->string('nickname')->nullable();

            // Dominican identity
            $table->string('cedula')->nullable()->unique();

            // Photo
            $table->string('photo')->nullable();

            // Personal info
            $table->date('birth_date')->nullable();

            $table->enum('sex', [
                'male',
                'female',
                'other'
            ])->nullable();

            $table->enum('marital_status', [
                'single',
                'married',
                'divorced',
                'widowed',
                'free_union'
            ])->nullable();

            $table->string('nationality')->nullable();

            // Contact
            $table->string('phone')->nullable();
            $table->string('email')->nullable();

            // Address
            $table->foreignId('province_id')->nullable()->constrained()->nullOnDelete();

            $table->foreignId('province_id_town')->nullable()->constrained('municipalities', 'id_town')->nullOnDelete();

            $table->text('address')->nullable();

            // Insurance
            $table->foreignId('insurance_company_id')
                ->nullable()
                ->constrained('insurance_companies')
                ->nullOnDelete();

            // Fiscal receipt type
            $table->string('types_of_tax_receipts')->nullable();

            // Emergency contact
            $table->string('emergency_contact_name')->nullable();
            $table->string('emergency_contact_alias')->nullable();

            $table->string('emergency_contact_cellphone')->nullable();

            $table->string('emergency_contact_phone_1')->nullable();

            $table->string('emergency_contact_phone_2')->nullable();

            // External integrations
            $table->string('amd_customer_id')->nullable();

            // NEC
            $table->string('nec')->unique();

            // Audit
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();

            // Important indexes
            $table->index('first_name');
            $table->index('last_name');
            $table->index('phone');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('patients');
    }
};
