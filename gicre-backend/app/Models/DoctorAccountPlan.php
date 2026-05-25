<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DoctorAccountPlan extends Model
{
    protected $fillable = [
        'plan',
        'price',
    ];

    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'account_plan_id');
    }
}