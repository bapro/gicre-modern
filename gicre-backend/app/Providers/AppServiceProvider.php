<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
    Gate::policy(\App\Models\Appointment::class, \App\Policies\AppointmentPolicy::class);
    Gate::policy(\App\Models\Patient::class, \App\Policies\PatientPolicy::class);
    Gate::policy(\App\Models\User::class, \App\Policies\UserPolicy::class);
    }
}
