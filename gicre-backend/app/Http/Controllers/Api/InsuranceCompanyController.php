<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InsuranceCompany;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InsuranceCompanyController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LIST
    |--------------------------------------------------------------------------
    */

    public function index(): JsonResponse
    {
        $insurances = InsuranceCompany::latest()->get();

        return response()->json($insurances);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW
    |--------------------------------------------------------------------------
    */

    public function show(int $id): JsonResponse
    {
        $insurance = InsuranceCompany::with([
            'medicalCenters',
            'doctors'
        ])->findOrFail($id);

        return response()->json($insurance);
    }

    /*
    |--------------------------------------------------------------------------
    | STORE
    |--------------------------------------------------------------------------
    */

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'logo' => 'nullable|string|max:255',
            'rnc' => 'nullable|string|max:100',
            'tel' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:255',
            'direccion' => 'nullable|string',
            'activate' => 'nullable|boolean',
            'ADMInsuranceID' => 'nullable|string|max:255',
        ]);

        $data['inserted_by'] = auth()->id();

        $insurance = InsuranceCompany::create($data);

        return response()->json([
            'message' => 'Insurance company created successfully',
            'data' => $insurance
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, int $id): JsonResponse
    {
        $insurance = InsuranceCompany::findOrFail($id);

        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'logo' => 'nullable|string|max:255',
            'rnc' => 'nullable|string|max:100',
            'tel' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:255',
            'direccion' => 'nullable|string',
            'activate' => 'nullable|boolean',
            'ADMInsuranceID' => 'nullable|string|max:255',
        ]);

        $data['updated_by'] = auth()->id();

        $insurance->update($data);

        return response()->json([
            'message' => 'Insurance company updated successfully',
            'data' => $insurance
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE
    |--------------------------------------------------------------------------
    */

    public function destroy(int $id): JsonResponse
    {
        $insurance = InsuranceCompany::findOrFail($id);

        $insurance->delete();

        return response()->json([
            'message' => 'Insurance company deleted successfully'
        ]);
    }
}