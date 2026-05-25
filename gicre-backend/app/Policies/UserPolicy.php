<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, [
            'super_admin',
            'center_admin'
        ]);
    }

    public function create(User $user): bool
    {
        return $user->role === 'super_admin';
    }

    public function update(User $user, User $target): bool
    {
        if ($user->role === 'super_admin') {
            return true;
        }

        if ($user->role === 'center_admin') {
            return $user->id !== $target->id;
        }

        return false;
    }

    public function delete(User $user, User $target): bool
    {
        return $user->role === 'super_admin';
    }
}