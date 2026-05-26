<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InsurancePlan;
use Illuminate\Http\JsonResponse;

class InsurancePlanController extends Controller
{
    /**
     * Display a listing of insurance plans.
     */
    public function index(): JsonResponse
    {
        $plans = InsurancePlan::query()
            ->orderBy('name')
            ->get();

        return response()->json($plans);
    }
}