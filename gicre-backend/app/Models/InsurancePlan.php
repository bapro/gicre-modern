<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InsurancePlan extends Model
{
    protected $fillable = [
        'name',
        'adm_cloud_invoice_plan',
        'active',
    ];
}