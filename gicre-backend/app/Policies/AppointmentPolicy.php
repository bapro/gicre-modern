<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Appointment;

class AppointmentPolicy
{
    public function view(User $user, Appointment $appointment): bool
    {
        if ($user->role === 'super_admin') {
            return true;
        }

        return $user->id === $appointment->doctor_id
            || $user->id === $appointment->created_by;
    }

    public function create(User $user): bool
    {
        return in_array($user->role, [
            'doctor',
            'center_admin',
            'super_admin'
        ]);
    }

    public function update(User $user, Appointment $appointment): bool
    {
        if ($user->role === 'super_admin') {
            return true;
        }

        return $user->id === $appointment->doctor_id;
    }

    public function changeStatus(User $user, Appointment $appointment): bool
    {
        return in_array($user->role, [
            'doctor',
            'center_admin',
            'super_admin'
        ]);
    }
}