<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Patient extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'nickname',
        'cedula',
        'photo',
        'birth_date',
        'phone',
        'email',
        'sex',
        'marital_status',
        'nationality',
        'insurance_company_id',
        'insurance_plan_id',
        'affiliation_type',
        'insurance_affiliation_number',
        'province_id',
        'municipality_id',
        'address',
        'types_of_tax_receipts',
        'emergency_contact_name',
        'emergency_contact_alias',
        'emergency_contact_cellphone',
        'emergency_contact_phone_1',
        'emergency_contact_phone_2',
        'adm_customer_id',
        'nec',
        'created_by'
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
        ];
    }

    public function insuranceCompany(): BelongsTo
    {
        return $this->belongsTo(InsuranceCompany::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }

    public function clinicalRecords(): HasMany
    {
        return $this->hasMany(ClinicalRecord::class);
    }

    public function insurancePlan():BelongsTo
{
    return $this->belongsTo(InsurancePlan::class);
}

public function province():BelongsTo
{
    return $this->belongsTo(Province::class);

}


}