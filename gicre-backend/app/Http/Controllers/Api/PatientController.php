<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    public function index(): JsonResponse
    {
        $patients = Patient::with('insuranceCompany')
            ->latest()
            ->get();

        return response()->json($patients);
    }

    public function show(int $id): JsonResponse
    {
        $patient = Patient::with('insuranceCompany')
            ->findOrFail($id);

        return response()->json($patient);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'nickname' => 'nullable|string|max:100',
            'cedula' => 'nullable|string|max:20',
            'birth_date' => 'required|date',
            'phone' => 'nullable|string|max:30',
            'email' => 'nullable|email|max:100',
            'sex' => 'required|string|max:20',
            'marital_status' => 'nullable|string|max:50',
            'nationality' => 'nullable|string|max:100',
            'insurance_company_id' => 'nullable|exists:insurance_companies,id',
            'insurance_plan_id' => 'nullable|integer',
            'affiliation_type' => 'nullable|in:titular,dependent',
            'insurance_affiliation_number' => 'nullable|string|max:100',
            'province_id' => 'nullable|integer',
            'municipality_id' => 'nullable|integer',
            'address' => 'nullable|string',
            'types_of_tax_receipts' => 'nullable|string|max:100',
            'emergency_contact_name' => 'nullable|string|max:100',
            'emergency_contact_alias' => 'nullable|string|max:100',
            'emergency_contact_cellphone' => 'nullable|string|max:30',
            'emergency_contact_phone_1' => 'nullable|string|max:30',
            'emergency_contact_phone_2' => 'nullable|string|max:30',
            'adm_customer_id' => 'nullable|string|max:100',
            'nec' => 'nullable|string|max:100',
        ]);

        $data['created_by'] = auth()->id();

        $patient = Patient::create($data);

        return response()->json([
            'message' => 'Patient created successfully',
            'data' => $patient
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $patient = Patient::findOrFail($id);

        $data = $request->validate([
            'first_name' => 'sometimes|string|max:100',
            'last_name' => 'sometimes|string|max:100',
            'nickname' => 'nullable|string|max:100',
            'cedula' => 'nullable|string|max:20',
            'birth_date' => 'sometimes|date',
            'phone' => 'nullable|string|max:30',
            'email' => 'nullable|email|max:100',
            'sex' => 'sometimes|string|max:20',
            'marital_status' => 'nullable|string|max:50',
            'nationality' => 'nullable|string|max:100',
            'insurance_company_id' => 'nullable|exists:insurance_companies,id',
            'insurance_plan_id' => 'nullable|integer',
            'affiliation_type' => 'nullable|in:titular,dependent',
            'insurance_affiliation_number' => 'nullable|string|max:100',
            'province_id' => 'nullable|integer',
            'municipality_id' => 'nullable|integer',
            'address' => 'nullable|string',
            'types_of_tax_receipts' => 'nullable|string|max:100',
            'emergency_contact_name' => 'nullable|string|max:100',
            'emergency_contact_alias' => 'nullable|string|max:100',
            'emergency_contact_cellphone' => 'nullable|string|max:30',
            'emergency_contact_phone_1' => 'nullable|string|max:30',
            'emergency_contact_phone_2' => 'nullable|string|max:30',
            'adm_customer_id' => 'nullable|string|max:100',
            'nec' => 'nullable|string|max:100',
        ]);

        $patient->update($data);

        return response()->json([
            'message' => 'Patient updated successfully',
            'data' => $patient
        ]);
    }
}