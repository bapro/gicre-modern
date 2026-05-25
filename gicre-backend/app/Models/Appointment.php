<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'nec',
    'patient_id',
    'doctor_id',
    'center_id',
    'specialty_id',
    'created_by',
    'updated_by',
    'appointment_date',
    'appointment_time',
    'appointment_number',
    'reason',
    'status',
    'created_by_patient',
    'google_event_id',
    'whatsapp_sent',
    'cancelled_at',
    'cancelled_by'
])]

class Appointment extends Model
{
    /*
    |--------------------------------------------------------------------------
    | Casts
    |--------------------------------------------------------------------------
    */

    protected function casts(): array
    {
        return [
            'appointment_date' => 'date',
            'appointment_time' => 'datetime:H:i',
            'created_by_patient' => 'boolean',
            'whatsapp_sent' => 'boolean',
            'cancelled_at' => 'datetime',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Relations
    |--------------------------------------------------------------------------
    */

    public function patient():BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    public function doctor():BelongsTo
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }

    public function center():BelongsTo
    {
        return $this->belongsTo(MedicalCenter::class, 'center_id');
    }

    public function specialty():BelongsTo
    {
        return $this->belongsTo(Specialty::class);
    }

    public function creator():BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater():BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function cancelledBy():BelongsTo
    {
        return $this->belongsTo(User::class, 'cancelled_by');
    }

    public function clinicalRecord():BelongsTo
    {
        return $this->hasOne(ClinicalRecord::class);
    }
}