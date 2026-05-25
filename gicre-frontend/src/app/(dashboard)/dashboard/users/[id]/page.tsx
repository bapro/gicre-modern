"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Pencil } from "lucide-react";
import { DoctorScheduleDialog } from "@/components/users/doctor-schedule-dialog";
import {
  ArrowLeft,
  Mail,
  Phone,
  Stethoscope,
  Building2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { usersService } from "@/services/usersService";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ViewDoctorUserPage() {
  const params = useParams();
  const id = params.id as string;

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await usersService.getById(id);
        setUser(data);
      } catch (error) {
        console.error("Error loading user:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) loadUser();
  }, [id]);

  if (loading) {
    return <p className="text-muted-foreground">Cargando usuario...</p>;
  }

  if (!user) {
    return <p className="text-red-600">Usuario no encontrado.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/users">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-primary">{user.name}</h1>
          <p className="text-sm text-muted-foreground">
            Perfil del médico registrado en GICRE
          </p>
        </div>
      </div>

      <Card className="rounded-2xl border bg-white shadow-sm">
        <CardContent className="space-y-6 p-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>

              <p className="text-sm text-muted-foreground">{user.role}</p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant={user.active ? "default" : "secondary"}>
                {user.active ? "Activo" : "Inactivo"}
              </Badge>

              <Link href={`/dashboard/users/${user.id}/edit`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Pencil className="h-4 w-4" />
                  Editar
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard
              icon={Mail}
              label="Correo electrónico"
              value={user.email}
            />
            <InfoCard icon={Phone} label="Teléfono" value={user.phone} />
            <InfoCard
              icon={Stethoscope}
              label="Exequatur"
              value={user.exequatur}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InfoBox
              title="Especialidad"
              value={user.specialty?.name || "No registrada"}
            />

            <InfoBox
              title="Plan de pago"
              value={
                user.account_plan?.plan ||
                user.accountPlan?.plan ||
                "No registrado"
              }
            />
          </div>

          <div>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <ShieldCheck className="h-5 w-5 text-primary" />
              Seguros médicos
            </h3>

            <div className="flex flex-wrap gap-2">
              {user.insurances?.length > 0 ? (
                user.insurances.map((insurance: any) => (
                  <Badge key={insurance.id} variant="secondary">
                    {insurance.name}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No tiene seguros asignados.
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <Building2 className="h-5 w-5 text-primary" />
              Centros médicos
            </h3>

            <div className="flex flex-wrap gap-2">
              {user.centers?.length > 0 ? (
                user.centers.map((center: any) => (
                  <button
                    key={center.id}
                    type="button"
                    onClick={() => {
                      setSelectedCenter(center);
                      setScheduleOpen(true);
                    }}
                    className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm transition hover:border-primary hover:bg-blue-50"
                  >
                    {center.name}
                  </button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No tiene centros asignados.
                </p>
              )}
            </div>

            <DoctorScheduleDialog
              open={scheduleOpen}
              onOpenChange={setScheduleOpen}
              doctorId={user.id}
              doctorName={user.name}
              center={selectedCenter}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value?: string;
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
        <Icon className="h-4 w-4" />
        {label}
      </div>

      <p className="text-sm text-foreground">{value || "No registrado"}</p>
    </div>
  );
}

function InfoBox({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-primary">{title}</p>
      <p className="mt-1 text-sm text-foreground">{value}</p>
    </div>
  );
}
