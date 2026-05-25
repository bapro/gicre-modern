<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class InsuranceCompany extends Model
{
    protected $fillable = [
        'title',
        'logo',
        'rnc',
        'tel',
        'email',
        'direccion',
        'activate',
        'ADMInsuranceID',
        'inserted_by',
        'updated_by',
    ];

    public function medicalCenters():BelongsToMany
    {
        return $this->belongsToMany(
            MedicalCenter::class,
            'center_insurance_company'
        )->withPivot('active')->withTimestamps();
    }

    public function doctors():BelongsToMany
{
    return $this->belongsToMany(
        User::class,
        'doctor_insurance',
        'insurance_company_id',
        'doctor_id'
    )->withPivot('active')->withTimestamps();
}
}