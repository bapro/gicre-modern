<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AppointmentService;
use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    public function __construct(
        private AppointmentService $service
    ) {}

    public function store(Request $request)
    {
        $data = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:users,id',
            'center_id' => 'required|exists:medical_centers,id',
            'appointment_date' => 'required|date',
            'appointment_time' => 'nullable',
            'reason' => 'nullable|string'
        ]);

        $exists = Appointment::where('patient_id', $data['patient_id'])
    ->whereDate('appointment_date', $data['appointment_date'])
    ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Este paciente ya tiene una cita registrada para esta fecha.'
            ], 422);
        }

        $appointment = $this->service->create($data);

        return response()->json($appointment, 201);
    }

    public function calendar(Request $request)
    {
        $data = $request->validate([
            'center_id' => 'required|exists:medical_centers,id',
            'doctor_id' => 'nullable|exists:users,id',
            'from' => 'required|date',
            'to' => 'required|date',
        ]);

        $query = Appointment::query()
            ->where('center_id', $data['center_id'])
            ->whereBetween('appointment_date', [$data['from'], $data['to']])
            ->with([
                'patient:id,first_name,last_name',
                'doctor:id,name'
            ]);

        if (!empty($data['doctor_id'])) {
            $query->where('doctor_id', $data['doctor_id']);
        }

        return response()->json([
            'events' => $query->orderBy('appointment_date')
                ->orderBy('appointment_time')
                ->get()
                ->map(function ($a) {
                    return [
                        'id' => $a->id,
                        'title' => $a->patient->first_name . ' ' . $a->patient->last_name,
                        'start' => date('c', strtotime($a->appointment_date . ' ' . $a->appointment_time)),
                        'status' => $a->status,
                        'doctor' => $a->doctor->name ?? null,
                    ];
                })
        ]);
    }


public function byPatient($patientId)
{
    $appointments = Appointment::with([
            'creator:id,name,email'
        ])
        ->where('patient_id', $patientId)
        ->orderBy('appointment_date')
        ->orderBy('appointment_time')
        ->get();

    return response()->json($appointments);
}


}