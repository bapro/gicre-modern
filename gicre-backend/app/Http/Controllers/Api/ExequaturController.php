<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exequatur;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExequaturController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | SEARCH EXEQUATUR
    |--------------------------------------------------------------------------
    */

   public function search(Request $request): JsonResponse
{
    $request->validate([
        'query' => 'required|string|min:1',
        'limit' => 'nullable|integer|min:1|max:100',
    ]);

    $query = $request->query('query');
    $limit = $request->query('limit', 20); // default = 20

    $results = Exequatur::query()

        ->where('exeq', 'ILIKE', "%{$query}%")
        ->orWhere('name', 'ILIKE', "%{$query}%")

        ->limit($limit)

        ->get([
            'id',
            'name',
            'exeq'
        ]);

    return response()->json([
        'data' => $results,
        'limit' => (int) $limit,
    ]);
}
}