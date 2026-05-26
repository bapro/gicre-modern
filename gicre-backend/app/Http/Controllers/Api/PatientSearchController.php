<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use Illuminate\Support\Facades\DB;

class PatientSearchController extends Controller
{
    public function searchBycedula($cedula)
    {
        $cedula = preg_replace('/[^0-9]/', '', $cedula);

        // 1. Chercher d'abord dans patients
        $patient = Patient::where('cedula', $cedula)->first();

        if ($patient) {
            return response()->json([
                'source' => 'patients',
                'patient' => $patient,
            ]);
        }

        // 2. Chercher dans padron
        $padron = DB::table('padron')
            ->leftJoin('padron_nacionalidad', 'padron.idnacionalidad', '=', 'padron_nacionalidad.id')
            ->leftJoin('padron_photos', 'padron.cedula', '=', 'padron_photos.cedula')
            ->select(
                'padron.*',
                'padron_nacionalidad.descripcion as nacionalidad',
                'padron_photos.image_path'
            )
            ->where('padron.cedula', $cedula)
            ->first();

        if (!$padron) {
            return response()->json([
                'message' => 'Paciente no encontrado',
            ], 404);
        }

        // 3. Créer le patient automatiquement
        $patient = Patient::create([
            'first_name' => $padron->nombres ?? '',
            'last_name' => trim(($padron->apellido1 ?? '') . ' ' . ($padron->apellido2 ?? '')),
            'cedula' => $padron->cedula,
            'birth_date' => $padron->fechanacimiento ? date('Y-m-d', strtotime($padron->fechanacimiento)) : null,
            'sex' => $padron->idsexo === 'M' ? 'male' : ($padron->idsexo === 'F' ? 'female' : null),
            'nationality' => $padron->nacionalidad ?? null,
            'photo' => $padron->image_path ? '/images/padron-photos/' . $padron->image_path : null,
            'nec' => $this->generateNec(),
        ]);

        return response()->json([
            'source' => 'padron',
            'patient' => $patient,
        ]);
    }

    private function generateNec(): string
    {
        do {
            $nec = now()->format('ymd') . rand(1000, 9999);
        } while (Patient::where('nec', $nec)->exists());

        return $nec;
    }
}