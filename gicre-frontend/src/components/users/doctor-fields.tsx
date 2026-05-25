"use client";

import { useEffect, useState } from "react";
import { Control, UseFormSetValue } from "react-hook-form";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { specialtiesService } from "@/services/specialtiesService";

import { ExequaturSearch } from "@/components/users/exequatur-search";
import { InsuranceSelector } from "@/components/users/insurance-selector";
import { SpecialtySelector } from "@/components/users/specialty-selector";

import type { FormValues } from "./user-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Separator } from "@/components/ui/separator";

interface Props {
  control: Control<FormValues>;
  setValue: UseFormSetValue<FormValues>;
}

const plans = [
  { id: 1, label: "Gratis" },
  { id: 2, label: "Mensual - $40 USD" },
  { id: 3, label: "Anual - $400 USD" },
];

export function DoctorFields({ control, setValue }: Props) {
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [doctorLinked, setDoctorLinked] = useState(false);
  useEffect(() => {
    const loadSpecialties = async () => {
      try {
        const data = await specialtiesService.getAll();
        setSpecialties(data);
      } catch (error) {
        console.error("Error loading specialties:", error);
      }
    };

    loadSpecialties();
  }, []);

  useEffect(() => {
    if (!doctorLinked) return;

    const timer = setTimeout(() => {
      setDoctorLinked(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [doctorLinked]);

  return (
    <div className="rounded-2xl border bg-white p-6 space-y-6 shadow-sm">
      {/* INFO MESSAGE */}
      {doctorLinked && (
        <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4 mt-0.5" />
          <span>
            El nombre del médico fue copiado automáticamente a la información
            personal.
          </span>
        </div>
      )}
      {/* HEADER */}
      <div>
        <h2 className="text-lg font-semibold">Información médica</h2>
        <p className="text-sm text-muted-foreground">
          Datos profesionales del médico
        </p>
      </div>

      <Separator />
      <div className="grid max-w-[700px] gap-3 md:grid-cols-2">
        {/* EXEQUATUR */}
        <FormField
          control={control}
          name="exequatur"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <ExequaturSearch
                  value={field.value || ""}
                  onChange={field.onChange}
                  onSelectDoctor={(doctor) => {
                    field.onChange(doctor.exeq);

                    setValue("name", doctor.name);
                    setValue("exequatur", doctor.exeq);
                    setDoctorLinked(true);
                  }}
                  onClearDoctor={() => {
                    setValue("name", "");
                    setDoctorLinked(false);
                  }}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        {/* SPECIALTY */}
        <FormField
          control={control}
          name="specialty"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormControl>
                <SpecialtySelector
                  value={field.value}
                  onChange={field.onChange}
                  options={specialties}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      {/* PAYMENT PLAN */}
      <FormField
        control={control}
        name="plan"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <p className="text-sm font-medium text-primary">Plan de pago</p>
            <div className="grid max-w-[520px] gap-3 md:grid-cols-3">
              {plans.map((plan) => {
                const selected = field.value === plan.id;

                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => field.onChange(plan.id)}
                    className={`rounded-xl border px-3 py-3 text-left text-sm transition-all ${
                      selected
                        ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                        : "hover:border-gray-400"
                    }`}
                  >
                    <p className="font-medium">{plan.label}</p>
                  </button>
                );
              })}
            </div>

            <FormMessage />
          </FormItem>
        )}
      />

      {/* INSURANCES */}
      <FormField
        control={control}
        name="insurances"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Seguros médicos</FormLabel>

            <FormControl>
              <InsuranceSelector
                value={field.value || []}
                onChange={field.onChange}
              />
            </FormControl>

            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
