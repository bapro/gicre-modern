<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\DoctorSchedule;

class DoctorScheduleController extends Controller
{
   public function store(Request $request)
{
    $data = $request->validate([
        'doctor_id' => 'required|exists:users,id',
        'center_id' => 'required|exists:medical_centers,id',
        'days_of_week' => 'required|array',
        'days_of_week.*' => 'required|string',
        'start_date' => 'required|date',
        'end_date' => 'required|date|after:start_date',
        'start_time' => 'required',
        'end_time' => 'required',
    ]);

    $created = [];

    foreach ($data['days_of_week'] as $day) {

        $created[] = DoctorSchedule::create([
            'doctor_id' => $data['doctor_id'],
            'center_id' => $data['center_id'],
            'day_of_week' => $day,
            'start_date' => $data['start_date'],
             'end_date' => $data['end_date'],
            'start_time' => $data['start_time'],
            'end_time' => $data['end_time'],
            'active' => true,
        ]);
    }

    return response()->json([
        'message' => 'Schedules created successfully',
        'data' => $created
    ]);
}

   public function update(Request $request, $id)
{
    $data = $request->validate([
        'doctor_id' => 'required|exists:users,id',
        'center_id' => 'required|exists:medical_centers,id',
        'days_of_week' => 'required|array',
        'days_of_week.*' => 'required|string',
        'start_date' => 'required|date',
        'end_date' => 'required|date|after:start_date',
        'start_time' => 'required',
        'end_time' => 'required',
    ]);

    $schedule = DoctorSchedule::findOrFail($id);

    // Supprimer tous les anciens horaires
    DoctorSchedule::where('doctor_id', $schedule->doctor_id)
        ->where('center_id', $schedule->center_id)
        ->delete();

    $updated = [];

    // Recréer les nouveaux horaires
    foreach ($data['days_of_week'] as $day) {

        $updated[] = DoctorSchedule::create([
            'doctor_id' => $data['doctor_id'],
            'center_id' => $data['center_id'],
            'day_of_week' => $day,
            'start_date' => $data['start_date'],
            'end_date' => $data['end_date'],
            'start_time' => $data['start_time'],
            'end_time' => $data['end_time'],
            'active' => true,
        ]);
    }

    return response()->json([
        'message' => 'Schedule updated successfully',
        'data' => $updated
    ]);
}

    public function destroy($id)
    {
        return response()->json([
            'message' => 'Schedule deleted (placeholder)'
        ]);
    }


public function showByDoctorAndCenter($doctorId, $centerId)
{
    $schedules = DoctorSchedule::where('doctor_id', $doctorId)
        ->where('center_id', $centerId)
        ->where('active', true)
        ->orderBy('id')
        ->get();

    if ($schedules->isEmpty()) {
        return response()->json(null, 200);
    }

    $first = $schedules->first();

    return response()->json([
        'id' => $first->id,
        'doctor_id' => $doctorId,
        'center_id' => $centerId,
        'days_of_week' => $schedules->pluck('day_of_week')->values(),
        'start_date' => optional($first->start_date)->format('Y-m-d'),
        'end_date' => optional($first->end_date)->format('Y-m-d'),
        'start_time' => $first->start_time,
        'end_time' => $first->end_time,
        'active' => $first->active,
    ]);
}


public function myCenters()
{
    $doctor = auth()->user();

    return response()->json(
        $doctor->centers()
            ->select(
                'medical_centers.id',
                'medical_centers.name',
                'medical_centers.address',
                'medical_centers.phone'
            )
            ->get()
    );
}

}