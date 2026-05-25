<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\MedicalCenter;

class MedicalCenterController extends Controller
{
    public function index()
    {
        return MedicalCenter::all();
    }

    public function show($id)
    {
         return MedicalCenter::with('insuranceCompanies')
        ->findOrFail($id);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
    'name' => 'required|string',
    'type' => 'required|in:public,private',
    'address' => 'required|string',
    'phone' => 'required|string',
    'email' => 'nullable|email',
    'logo' => 'required|string',
    'rnc' => 'required|string',
]);

        return MedicalCenter::create($data);
    }

    public function update(Request $request, $id)
    {
        $center = MedicalCenter::findOrFail($id);
        $center->update($request->all());

        return $center;
    }

 public function attachInsurance(Request $request, $id)
{
    $data = $request->validate([
        'insurance_company_id' => 'required|exists:insurance_companies,id',
    ]);

    $center = MedicalCenter::findOrFail($id);

    $center->insuranceCompanies()->attach(
        $data['insurance_company_id'],
        [
            'active' => true
        ]
    );

    return response()->json([
        'message' => 'Insurance attached successfully'
    ]);
}

    public function destroy($id)
    {
        MedicalCenter::destroy($id);

        return response()->noContent();
    }
}