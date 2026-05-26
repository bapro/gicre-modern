<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\MedicalCenterController;
use App\Http\Controllers\Api\DoctorScheduleController;
use App\Http\Controllers\Api\PatientController;
use App\Http\Controllers\Api\SpecialtyController;
use App\Http\Controllers\Api\InsuranceCompanyController;
use App\Http\Controllers\Api\ExequaturController;
use App\Http\Controllers\Api\PatientSearchController;
use App\Http\Controllers\Api\InsurancePlanController;


/*
|--------------------------------------------------------------------------
| AUTH PUBLIC
|--------------------------------------------------------------------------
*/

Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| AUTHENTICATED USER
|--------------------------------------------------------------------------
*/



Route::middleware('auth:sanctum')->group(function () {
// Doctor's centers (available to doctors and super admins)
Route::get('/doctor/me/centers',[DoctorScheduleController::class, 'myCenters']);
// Doctor's schedules (available to doctors)
 Route::get('/doctor-schedules/doctor/{doctorId}/center/{centerId}', [DoctorScheduleController::class, 'showByDoctorAndCenter']);

// Patient search by cedula (available to all authenticated users)
Route::get('/patients/search/cedula/{cedula}', [PatientSearchController::class, 'searchByCedula']);
// insurance plans (read-only for all authenticated users)
Route::get('/insurance-plans', [InsurancePlanController::class, 'index']);
// exequaturs search (available to all authenticated users)
Route::get('/exequaturs/search', [ExequaturController::class,'search']);

// specialties (read-only for all authenticated users)
  Route::get('/specialties', [SpecialtyController::class, 'index']);
  Route::get('/specialties/{id}', [SpecialtyController::class, 'show']);

   // current user
    Route::get('/me', [AuthController::class, 'me']);

    // logout (any logged user)
    Route::post('/logout', [AuthController::class, 'logout']);

    /*
    |--------------------------------------------------------------------------
    | APPOINTMENTS (business logic)
    |--------------------------------------------------------------------------
    */

    Route::post('/appointments', [AppointmentController::class, 'store']);
    Route::get('/calendar/appointments', [AppointmentController::class, 'calendar']);
    Route::get('/patients/{patient}/appointments', [AppointmentController::class, 'byPatient']);  
     /*
    |--------------------------------------------------------------------------
    | CENTERS (read access for all authenticated users)
    |--------------------------------------------------------------------------
    */

    Route::get('/centers', [MedicalCenterController::class, 'index']);
    Route::get('/centers/{id}', [MedicalCenterController::class, 'show']);

    /* PATIENTS MANAGEMENT */
    Route::get('/patients', [PatientController::class, 'index']);
    Route::post('/patients', [PatientController::class, 'store']);
    Route::get('/patients/{id}', [PatientController::class, 'show']);
    Route::put('/patients/{id}', [PatientController::class, 'update']);

  // insurance companies (read-only for all authenticated users)
    Route::get('/insurance-companies', [InsuranceCompanyController::class,'index']);
    Route::get('/insurance-companies/{id}', [InsuranceCompanyController::class,'show']);

     /*
    |--------------------------------------------------------------------------
    | DOCTOR SCHEDULES
    |--------------------------------------------------------------------------
    */

    Route::post('/doctor-schedules', [DoctorScheduleController::class, 'store']);
    Route::put('/doctor-schedules/{id}', [DoctorScheduleController::class, 'update']);
    Route::delete('/doctor-schedules/{id}', [DoctorScheduleController::class, 'destroy']);
});

/*
|--------------------------------------------------------------------------
| SUPER ADMIN ONLY (system management)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'role:super_admin'])->group(function () {

    // USERS MANAGEMENT
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);

    /*
    |--------------------------------------------------------------------------
    | CENTERS MANAGEMENT
    |--------------------------------------------------------------------------
    */

    Route::post('/centers', [MedicalCenterController::class, 'store']);
    Route::put('/centers/{id}', [MedicalCenterController::class, 'update']);
    Route::delete('/centers/{id}', [MedicalCenterController::class, 'destroy']);
    Route::post('/centers/{id}/insurances',[MedicalCenterController::class, 'attachInsurance']);

    
   
    /* SPECIALTIES MANAGEMENT */
      Route::post('/specialties', [SpecialtyController::class, 'store']);
      Route::put('/specialties/{id}', [SpecialtyController::class, 'update']);
      Route::delete('/specialties/{id}', [SpecialtyController::class, 'destroy']);

      /* INSURANCES MANAGEMENT */

       Route::post('/insurance-companies', [
        InsuranceCompanyController::class,
        'store'
    ]);

    Route::put('/insurance-companies/{id}', [
        InsuranceCompanyController::class,
        'update'
    ]);

    Route::delete('/insurance-companies/{id}', [
        InsuranceCompanyController::class,
        'destroy'
    ]);
});