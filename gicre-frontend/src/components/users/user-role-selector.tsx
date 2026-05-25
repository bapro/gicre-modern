"use client";

import {
  Stethoscope,
  Shield,
  UserCog,
  HeartPulse,
  Building2,
} from "lucide-react";

import { cn } from "@/lib/utils";

const roles = [
  {
    value: "doctor",
    title: "Médico",
    description: "Acceso médico completo",
    icon: Stethoscope,
  },

  {
    value: "medical_assistant",
    title: "Asistente Médico",
    description: "Soporte clínico",
    icon: HeartPulse,
  },

  {
    value: "nurse",
    title: "Enfermera",
    description: "Gestión de pacientes",
    icon: Shield,
  },
  {
    value: "super_admin",
    title: "Super Admin",
    description: "Administración global",
    icon: UserCog,
  },

  {
    value: "center_admin",
    title: "Administrador de Centro",
    description: "Gestión del centro médico",
    icon: Building2,
  },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function UserRoleSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
      {roles.map((role) => {
        const Icon = role.icon;

        const selected = value === role.value;

        return (
          <button
            key={role.value}
            type="button"
            onClick={() => onChange(role.value)}
            className={cn(
              "rounded-xl border p-3 text-left transition-all",
              "hover:border-blue-500 hover:shadow-md",
              selected && "border-blue-600 bg-blue-50 shadow-md",
            )}
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "rounded-lg p-2",
                  selected ? "bg-primary text-white" : "bg-gray-100",
                )}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-medium text-sm">{role.title}</h3>

                <p className="text-xs text-gray-500 mt-0.5">
                  {role.description}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
