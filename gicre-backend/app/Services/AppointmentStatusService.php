<?php

namespace App\Services;

use App\Models\Appointment;
use Exception;

class AppointmentStatusService
{
    private array $transitions = [
        'scheduled' => ['confirmed', 'cancelled', 'no_show'],
        'confirmed' => ['in_progress', 'cancelled', 'no_show'],
        'in_progress' => ['completed'],
        'completed' => [],
        'cancelled' => [],
        'no_show' => [],
    ];

    public function changeStatus(Appointment $appointment, string $newStatus): Appointment
    {
        $current = $appointment->status;

        if (!isset($this->transitions[$current])) {
            throw new Exception("Invalid current status");
        }

        if (!in_array($newStatus, $this->transitions[$current])) {
            throw new Exception("Invalid status transition: $current → $newStatus");
        }

        $appointment->status = $newStatus;

        // timestamps métier
        if ($newStatus === 'completed') {
            $appointment->completed_at = now();
        }

        $appointment->save();

        return $appointment;
    }
}