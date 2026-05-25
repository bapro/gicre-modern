<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DoctorSchedule extends Model
{
    protected $fillable = [
        'doctor_id',
        'center_id',
        'day_of_week',
        'start_date',
         'end_date',
        'start_time',
        'end_time',
        'active'
    ];

    protected function casts(): array
{
    return [
        'start_date' => 'date',
        'end_date' => 'date',
        'active' => 'boolean',
    ];
}

    public function doctor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }

    public function center(): BelongsTo
    {
        return $this->belongsTo(MedicalCenter::class, 'center_id');
    }
}