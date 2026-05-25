<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Specialty;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SpecialtyController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LIST
    |--------------------------------------------------------------------------
    */

    public function index(): JsonResponse
    {
        $specialties = Specialty::latest()->get();

        return response()->json($specialties);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW
    |--------------------------------------------------------------------------
    */

    public function show(int $id): JsonResponse
    {
        $specialty = Specialty::findOrFail($id);

        return response()->json($specialty);
    }

    /*
    |--------------------------------------------------------------------------
    | STORE
    |--------------------------------------------------------------------------
    */

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:255|unique:specialties,name',
        ]);

        $specialty = Specialty::create($data);

        return response()->json([
            'message' => 'Specialty created successfully',
            'data' => $specialty
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE
    |--------------------------------------------------------------------------
    */

    public function update(Request $request, int $id): JsonResponse
    {
        $specialty = Specialty::findOrFail($id);

        $data = $request->validate([
            'name' => 'required|string|max:255|unique:specialties,name,' . $id,
        ]);

        $specialty->update($data);

        return response()->json([
            'message' => 'Specialty updated successfully',
            'data' => $specialty
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE
    |--------------------------------------------------------------------------
    */

    public function destroy(int $id): JsonResponse
    {
        $specialty = Specialty::findOrFail($id);

        $specialty->delete();

        return response()->json([
            'message' => 'Specialty deleted successfully'
        ]);
    }
}