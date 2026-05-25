<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Patient;

class PatientPolicy
{
    public function view(User $user, Patient $patient): bool
    {
        if ($user->role === 'super_admin') {
            return true;
        }

        return true; 
        // MVP: tous les doctors du center peuvent voir
        // (on raffinera avec center_scope ensuite)
    }

    public function create(User $user): bool
    {
        return in_array($user->role, [
            'doctor',
            'center_admin',
            'medical_assistant',
            'super_admin'
        ]);
    }

    public function update(User $user, Patient $patient): bool
    {
        return in_array($user->role, [
            'doctor',
            'center_admin',
            'super_admin'
        ]);
    }
}