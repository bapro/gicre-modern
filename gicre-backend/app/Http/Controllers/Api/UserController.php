<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserController extends Controller
{
    /*
    |-----------------------------------------
    | LIST USERS
    |-----------------------------------------
    */
    public function index()
    {
        return User::latest()->get();
    }

    /*
    |-----------------------------------------
    | CREATE USER
    |-----------------------------------------
    */
  public function store(Request $request)
{
    $validated = $request->validate([

        'name' => ['required', 'string', 'max:255'],

        'email' => [
            'required',
            'email',
            'unique:users,email'
        ],

        'phone' => ['required'],

        'role' => ['required'],

        //'password' => ['required', 'min:6'],

        'exequatur' => [
            'nullable',
            'string'
        ],

        'specialty_id' => [
            'nullable',
            'exists:specialties,id'
        ],

        'account_plan_id' => [
        'nullable',
            'exists:doctor_account_plans,id'
        ],

        'insurance_ids' => ['nullable', 'array'],

        'insurance_ids.*' => [
        'integer',
        'exists:insurance_companies,id'
       ],
       'center_ids' => ['nullable', 'array'],

        'center_ids.*' => [
            'exists:medical_centers,id'
        ],
    ]);

    // VALIDATION CONDITIONNELLE
    if ($validated['role'] === 'doctor') {

        if (empty($validated['exequatur'])) {
            return response()->json([
                'message' => 'El exequatur es obligatorio'
            ], 422);
        }

        if (empty($validated['specialty_id'])) {
            return response()->json([
                'message' => 'La especialidad es obligatoria'
            ], 422);
        }

        if (empty($validated['insurance_ids'])) {
            return response()->json([
                'message' => 'Seleccione al menos un seguro'
            ], 422);
        }
    }
    $tempPassword = Str::random(10);
    // CREATE USER
    $user = User::create([
        'name' => $validated['name'],

        'email' => $validated['email'],

        'phone' => $validated['phone'],

        //'password' => Hash::make($validated['password']),
        'password' => Hash::make($tempPassword),

        'role' => $validated['role'],

        'specialty_id' => $validated['specialty_id'] ?? null,

        'exequatur' => $validated['exequatur'] ?? null,

        'account_plan_id' => $validated['account_plan_id'] ?? null,

        'active' => true,
    ]);

    // INSURANCES
    if ( $user->role === 'doctor'&& !empty($validated['insurance_ids'])) {
        $user->insurances()->sync(
            $validated['insurance_ids']
        );
    }

    if (!empty($validated['center_ids'])) {

    $user->centers()->sync(
        $validated['center_ids']
    );
  }

    return response()->json([
        'message' => 'Usuario creado correctamente',
        'temporary_password' => $tempPassword,
        'user' => $user
    ]);
}

    /*
    |-----------------------------------------
    | SHOW USER
    |-----------------------------------------
    */
    public function show($id)
    {
        return User::with([
        'specialty',
        'accountPlan',
        'insurances',
        'centers'
    ])->findOrFail($id);
    }

    /*
    |-----------------------------------------
    | UPDATE USER
    |-----------------------------------------
    */
  public function update(Request $request, $id)
{
    $user = User::findOrFail($id);

    $data = $request->validate([
        'name' => ['sometimes', 'string', 'max:255'],
        'email' => ['sometimes', 'email', 'unique:users,email,' . $user->id],
        'role' => ['sometimes', 'string'],
        'phone' => ['nullable', 'string'],
        'whatsapp' => ['nullable', 'string'],
        'cedula' => ['nullable', 'string'],
        'exequatur' => ['nullable', 'string'],
        'specialty_id' => ['nullable', 'exists:specialties,id'],
        'account_plan_id' => ['nullable', 'exists:doctor_account_plans,id'],
        'active' => ['sometimes', 'boolean'],
        'center_ids' => ['nullable', 'array'],
        'center_ids.*' => ['exists:medical_centers,id'],
        'insurance_ids' => ['nullable', 'array'],
        'insurance_ids.*' => ['integer', 'exists:insurance_companies,id'],
    ]);

    $user->update([
        'name' => $data['name'] ?? $user->name,
        'email' => $data['email'] ?? $user->email,
        'role' => $data['role'] ?? $user->role,
        'phone' => $data['phone'] ?? $user->phone,
        'whatsapp' => $data['whatsapp'] ?? $user->whatsapp,
        'cedula' => $data['cedula'] ?? $user->cedula,
        'exequatur' => $data['exequatur'] ?? $user->exequatur,
        'specialty_id' => $data['specialty_id'] ?? $user->specialty_id,
        'account_plan_id' => $data['account_plan_id'] ?? $user->account_plan_id,
        'active' => $data['active'] ?? $user->active,
    ]);

    if (array_key_exists('center_ids', $data)) {
        $user->centers()->sync($data['center_ids'] ?? []);
    }

    if (array_key_exists('insurance_ids', $data)) {
        $user->insurances()->sync($data['insurance_ids'] ?? []);
    }

    return response()->json([
        'message' => 'User updated successfully',
        'data' => $user->load([
            'specialty',
            'accountPlan',
            'centers',
            'insurances',
        ]),
    ]);
}

    /*
    |-----------------------------------------
    | DELETE USER
    |-----------------------------------------
    */
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'message' => 'User deleted'
        ]);
    }
}