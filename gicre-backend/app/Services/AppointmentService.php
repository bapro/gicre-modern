<?php

namespace App\Services;

use App\Models\Appointment;
use App\Services\ScheduleService;
use Illuminate\Support\Facades\DB;

class AppointmentService
{
    public function __construct(
        private ScheduleService $scheduleService
    ) {}

    public function create(array $data): Appointment
    {
        // 1. check schedule
        if (! $this->scheduleService->isAvailable(
            $data['doctor_id'],
            $data['center_id'],
            $data['appointment_date'].' '.$data['appointment_time']
        )) {
            throw new \Exception('Doctor not available at this time');
        }

        // 2. transaction + anti double booking
        return DB::transaction(function () use ($data) {

            $exists = Appointment::where('doctor_id', $data['doctor_id'])
                ->where('center_id', $data['center_id'])
                ->where('appointment_date', $data['appointment_date'])
                ->where('appointment_time', $data['appointment_time'])
                ->whereIn('status', ['scheduled', 'confirmed'])
                ->lockForUpdate()
                ->exists();

            if ($exists) {
                throw new \Exception('This time slot is already booked');
            }

            return Appointment::create([
                'patient_id' => $data['patient_id'],
                'doctor_id' => $data['doctor_id'],
                'center_id' => $data['center_id'],
                'appointment_date' => $data['appointment_date'],
                'appointment_time' => $data['appointment_time'],
                'reason' => $data['reason'] ?? null,
                'status' => 'scheduled',
                'created_by' => auth()->id(),
            ]);
        });
    }
}