<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class MedicalCenter extends Model
{
    protected $fillable = [
        'name',
        'type',
        'address',
        'phone',
        'email',
        'logo',
        'active',
        'rnc',
        'province_id',
     'created_by',
    ];

    public function insuranceCompanies(): BelongsToMany
    {
        return $this->belongsToMany(
            InsuranceCompany::class,
            'center_insurance_company'
        )->withPivot('active')->withTimestamps();
    }
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(
            User::class,
            'center_user',
            'center_id',
            'user_id'
        )->withTimestamps();
    }

    public function doctors(): BelongsToMany
    {
        return $this->users()
            ->where('role', 'doctor');
    }

     public function assistants(): BelongsToMany
    {
        return $this->users()
            ->where('role', 'medical_assistant');
    }

     public function nurses(): BelongsToMany
    {
        return $this->users()
            ->where('role', 'nurse');
    }
    public function centerAdmins(): BelongsToMany
    {
        return $this->users()
            ->where('role', 'center_admin');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(
            User::class,
            'created_by'
        );
    }
}