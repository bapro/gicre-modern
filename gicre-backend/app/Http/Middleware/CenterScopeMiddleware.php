<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\DB;

class CenterScopeMiddleware
{
    public function handle(
        Request $request,
        Closure $next
    ): Response {

        $user = auth()->user();

        if (! $user) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        // SUPER ADMIN BYPASS
        if ($user->role === 'super_admin') {
            return $next($request);
        }

        $centerId = $request->route('center');

        if (! $centerId) {
            return response()->json([
                'message' => 'Center not specified'
            ], 400);
        }

        // CHECK CENTER ACCESS
        $allowed = DB::table('center_user')
            ->where('center_id', $centerId)
            ->where('user_id', $user->id)
            ->exists();

        if (! $allowed) {
            return response()->json([
                'message' => 'Unauthorized center access'
            ], 403);
        }

        return $next($request);
    }
}