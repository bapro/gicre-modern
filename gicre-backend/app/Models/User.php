<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class User extends Authenticatable
{
    use HasApiTokens;
    use HasFactory;
    use Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'phone',
        'whatsapp',
        'cedula',
        'exequatur',
        'specialty_id',
        'account_plan_id',
        'must_change_password',
        'active',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'active' => 'boolean',
            'must_change_password' => 'boolean',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | RELATIONS
    |--------------------------------------------------------------------------
    */

    public function specialty(): BelongsTo
    {
        return $this->belongsTo(Specialty::class);
    }

    public function accountPlan(): BelongsTo
    {
        return $this->belongsTo(
            DoctorAccountPlan::class,
            'account_plan_id'
        );
    }

    public function insurances(): BelongsToMany
    {
        return $this->belongsToMany(
            InsuranceCompany::class,
            'doctor_insurance',
            'doctor_id',
            'insurance_company_id'
        )->withPivot('active')
         ->withTimestamps();
    }

    public function centers(): BelongsToMany
    {
        return $this->belongsToMany(
            MedicalCenter::class,
            'center_user',
            'user_id',
            'center_id'
        )->withTimestamps();
    }

    public function assistants(): BelongsToMany
    {
        return $this->belongsToMany(
            User::class,
            'doctor_assistant',
            'doctor_id',
            'assistant_id'
        )->withPivot([
            'center_id',
            'active'
        ])->withTimestamps();
    }

    public function doctors(): BelongsToMany
    {
        return $this->belongsToMany(
            User::class,
            'doctor_assistant',
            'assistant_id',
            'doctor_id'
        )->withPivot([
            'center_id',
            'active'
        ])->withTimestamps();
    }

    public function appointments(): HasMany
    {
        return $this->hasMany(
            Appointment::class,
            'doctor_id'
        );
    }

    public function clinicalRecords(): HasMany
    {
        return $this->hasMany(
            ClinicalRecord::class,
            'doctor_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | ROLE HELPERS
    |--------------------------------------------------------------------------
    */

    public function isSuperAdmin(): bool
    {
        return $this->role === 'super_admin';
    }

    public function isCenterAdmin(): bool
    {
        return $this->role === 'center_admin';
    }

    public function isDoctor(): bool
    {
        return $this->role === 'doctor';
    }

    public function isAssistant(): bool
    {
        return $this->role === 'medical_assistant';
    }

    public function isNurse(): bool
    {
        return $this->role === 'nurse';
    }

    

    
}