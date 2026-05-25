<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'appointment_id',
    'patient_id',
    'doctor_id',
    'center_id',
    'specialty_id',
    'chief_complaint',
    'current_illness',
    'clinical_conclusion',
    'status',
    'doctor_signature',
    'signed_at',
    'created_by',
    'updated_by',
    'locked_at'
])]

class ClinicalRecord extends Model
{
    use SoftDeletes;
    /*
    |--------------------------------------------------------------------------
    | Casts
    |--------------------------------------------------------------------------
    */

    protected function casts(): array
    {
        return [
            'signed_at' => 'datetime',
            'locked_at' => 'datetime',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Relations
    |--------------------------------------------------------------------------
    */

    public function appointment(): BelongsTo
{
    return $this->belongsTo(Appointment::class);
}

   public function patient(): BelongsTo
{
    return $this->belongsTo(Patient::class);
}

public function doctor(): BelongsTo
{
    return $this->belongsTo(User::class, 'doctor_id');
}

public function center(): BelongsTo
{
    return $this->belongsTo(MedicalCenter::class, 'center_id');
}

public function specialty(): BelongsTo
{
    return $this->belongsTo(Specialty::class);
}
}