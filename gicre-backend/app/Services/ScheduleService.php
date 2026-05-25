<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class ScheduleService
{
    public function isAvailable($doctorId, $centerId, $dateTime): bool
    {
        $day = strtolower(date('l', strtotime($dateTime)));
        $time = date('H:i:s', strtotime($dateTime));

        return DB::table('doctor_schedules')
            ->where('doctor_id', $doctorId)
            ->where('center_id', $centerId)
            ->where('day_of_week', $day)
            ->where('active', true)
            ->where('start_time', '<=', $time)
            ->where('end_time', '>=', $time)
            ->exists();
    }
}