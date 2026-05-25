"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

import { usersService } from "@/services/usersService";
import { CenterSelector } from "@/components/users/center-selector";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { UserRoleSelector } from "@/components/users/user-role-selector";
import { PersonalInfoFields } from "@/components/users/personal-info-fields";
import { ContactFields } from "@/components/users/contact-fields";
import { DoctorFields } from "@/components/users/doctor-fields";

const formSchema = z
  .object({
    role: z.string(),
    name: z.string().min(2, "Nombre requerido"),
    email: z.string().email("Correo inválido"),
    phone: z.string().min(1, "Teléfono requerido"),
    whatsapp: z.string().optional(),
    cedula: z.string().optional(),
    exequatur: z.string().optional(),
    specialty: z.number().optional(),
    plan: z.number().optional(),
    insurances: z.array(z.string()).optional(),
    center_ids: z.array(z.number()).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === "doctor") {
      if (!data.exequatur) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["exequatur"],
          message: "El exequatur es obligatorio",
        });
      }

      if (!data.specialty) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["specialty"],
          message: "Seleccione una especialidad",
        });
      }

      if (!data.insurances || data.insurances.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["insurances"],
          message: "Seleccione al menos un seguro",
        });
      }
    }

    if (["doctor", "medical_assistant", "nurse"].includes(data.role)) {
      if (!data.center_ids || data.center_ids.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["center_ids"],
          message: "Seleccione al menos un centro",
        });
      }
    }

    if (data.role === "center_admin") {
      if (!data.center_ids || data.center_ids.length !== 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["center_ids"],
          message: "Seleccione un centro",
        });
      }
    }
  });

export type FormValues = z.infer<typeof formSchema>;

interface UserFormProps {
  mode?: "create" | "edit";
  userId?: string;
  initialData?: any;
  onSuccess?: () => void;
}

export default function UserForm({
  mode = "create",
  userId,
  initialData,
  onSuccess,
}: UserFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      role: initialData?.role || "doctor",
      name: initialData?.name || "",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      whatsapp: initialData?.whatsapp || "",
      cedula: initialData?.cedula || "",
      exequatur: initialData?.exequatur || "",
      specialty: initialData?.specialty_id || initialData?.specialty?.id,
      plan:
        initialData?.account_plan_id ||
        initialData?.accountPlan?.id ||
        initialData?.account_plan?.id ||
        1,
      insurances:
        initialData?.insurances?.map((insurance: any) =>
          insurance.id.toString(),
        ) || [],
      center_ids: initialData?.centers?.map((center: any) => center.id) || [],
    },
  });

  const role = form.watch("role");

  const onSubmit = async (values: FormValues) => {
    try {
      const payload = {
        ...values,
        specialty_id: values.specialty,
        account_plan_id: values.plan,
        insurance_ids: values.insurances?.map(Number) || [],
        center_ids: values.center_ids || [],
      };

      if (mode === "edit" && userId) {
        await usersService.update(userId, payload);
        toast.success("Usuario actualizado correctamente");
        onSuccess?.();
        return;
      }

      await usersService.create(payload);
      toast.success("Usuario creado correctamente");

      form.reset({
        role: "doctor",
        name: "",
        email: "",
        phone: "",
        whatsapp: "",
        cedula: "",
        exequatur: "",
        specialty: undefined,
        plan: 1,
        insurances: [],
        center_ids: [],
      });
    } catch (error: any) {
      console.error(error);

      toast.error(
        mode === "edit"
          ? "Error al actualizar usuario"
          : "Error al crear usuario",
      );
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de usuario</FormLabel>

                  <FormControl>
                    <UserRoleSelector
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <PersonalInfoFields control={form.control} />

            <ContactFields control={form.control} />

            {role !== "super_admin" && (
              <FormField
                control={form.control}
                name="center_ids"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <CenterSelector
                        value={field.value || []}
                        onChange={field.onChange}
                        single={role === "center_admin"}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {role === "doctor" && (
              <DoctorFields control={form.control} setValue={form.setValue} />
            )}

            <div className="flex justify-end pt-4">
              <Button type="submit" className="w-full md:w-auto">
                {mode === "edit" ? "Actualizar usuario" : "Guardar usuario"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
