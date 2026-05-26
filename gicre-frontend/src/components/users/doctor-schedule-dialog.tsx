"use client";
import { useState, useEffect } from "react";
import { CalendarDays, Clock, Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { doctorScheduleService } from "@/services/doctorScheduleService";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const DAYS = [
  { value: "monday", label: "Lunes" },
  { value: "tuesday", label: "Martes" },
  { value: "wednesday", label: "Miércoles" },
  { value: "thursday", label: "Jueves" },
  { value: "friday", label: "Viernes" },
  { value: "saturday", label: "Sábado" },
  { value: "sunday", label: "Domingo" },
];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doctorId: number | string;
  doctorName: string;
  center: {
    id: number;
    name: string;
  } | null;
}

export function DoctorScheduleDialog({
  open,
  onOpenChange,
  doctorId,
  doctorName,
  center,
}: Props) {
  const [days, setDays] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [startTime, setStartTime] = useState("07:00");
  const [endTime, setEndTime] = useState("22:00");
  const [loading, setLoading] = useState(false);

  const [scheduleId, setScheduleId] = useState<number | null>(null);
  const [loadingSchedule, setLoadingSchedule] = useState(false);

  useEffect(() => {
    async function loadSchedule() {
      if (!center || !open) return;

      try {
        setLoadingSchedule(true);

        const data = await doctorScheduleService.getByDoctorAndCenter(
          doctorId,
          center.id,
        );

        if (data) {
          setScheduleId(data.id);

          setDays(data.days_of_week || []);

          setStartTime(data.start_time?.slice(0, 5) || "07:00");

          setEndTime(data.end_time?.slice(0, 5) || "22:00");

          setStartDate(data.start_date || "");

          setEndDate(data.end_date || "");
        }
      } catch (error: any) {
        console.error("Schedule error:", error.response?.data || error);

        toast.error(
          error.response?.data?.message || "Error al crear la agenda",
        );
      } finally {
        setLoadingSchedule(false);
      }
    }

    loadSchedule();
  }, [doctorId, center, open]);

  const toggleDay = (day: string) => {
    if (days.includes(day)) {
      setDays(days.filter((item) => item !== day));
    } else {
      setDays([...days, day]);
    }
  };

  const selectAll = () => {
    setDays(DAYS.map((day) => day.value));
  };

  const clearAll = () => {
    setDays([]);
  };

  const appointmentLink = center
    ? `https://gicrerd.com/patient_appointment/home/${doctorId}/${center.id}`
    : "";

  const handleSubmit = async () => {
    if (!center) return;
    if (!startDate || !endDate) {
      toast.error("Seleccione fecha inicial y fecha final");
      return;
    }
    if (days.length === 0) {
      toast.error("Seleccione al menos un día");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        doctor_id: doctorId,
        center_id: center.id,
        days_of_week: days,
        start_date: startDate,
        end_date: endDate,
        start_time: startTime,
        end_time: endTime,
      };

      if (scheduleId) {
        await doctorScheduleService.update(scheduleId, payload);
        toast.success("Agenda actualizada correctamente");
      } else {
        await doctorScheduleService.create(payload);
        toast.success("Agenda creada correctamente");
      }

      onOpenChange(false);
    } catch (error: any) {
      console.error("Schedule error:", error.response?.data || error);

      toast.error(error.response?.data?.message || "Error al crear la agenda");
    } finally {
      setLoading(false);
    }
  };

  if (!center) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[95vw] overflow-y-auto rounded-2xl bg-white sm:max-w-[1100px]">
        <DialogHeader className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
                <CalendarDays className="h-6 w-6" />
              </div>

              <div>
                <DialogTitle className="text-2xl font-bold text-primary">
                  Crear agenda del médico
                </DialogTitle>

                <p className="text-sm text-muted-foreground">
                  Configuración de disponibilidad por centro médico
                </p>
              </div>
            </div>

            {scheduleId && (
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                Agenda ya configurada
              </span>
            )}
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Médico
              </p>
              <p className="mt-1 text-base font-semibold text-foreground">
                {doctorName}
              </p>
            </div>

            <div className="rounded-xl border bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Centro seleccionado
              </p>
              <p className="mt-1 text-base font-semibold text-foreground">
                {center.name}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="rounded-xl border bg-slate-50 p-4">
            <p className="mb-2 text-sm font-medium text-red-600">
              Enlace para enviar al paciente y crear su cita en este centro
            </p>

            <div className="flex overflow-hidden rounded-xl border bg-white">
              <input
                readOnly
                value={appointmentLink}
                className="flex-1 px-3 py-3 text-sm outline-none"
              />

              <Button
                type="button"
                variant="outline"
                className="h-auto rounded-none border-0 border-l"
                onClick={() => {
                  navigator.clipboard.writeText(appointmentLink);
                  toast.success("Enlace copiado");
                }}
              >
                <Copy className="mr-2 h-4 w-4" />
                Copiar
              </Button>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="font-semibold text-primary">Días disponibles</p>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={selectAll}
                >
                  Elegir todos
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                >
                  Limpiar
                </Button>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {DAYS.map((day) => (
                <label
                  key={day.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 hover:bg-slate-50"
                >
                  <Checkbox
                    checked={days.includes(day.value)}
                    onCheckedChange={() => toggleDay(day.value)}
                  />
                  <span className="text-sm font-medium">{day.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border bg-white p-4">
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                Fecha inicial
              </label>

              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-14 w-full rounded-xl border bg-white px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="rounded-xl border bg-white p-4">
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                Fecha final
              </label>

              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-14 w-full rounded-xl border bg-white px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border bg-white p-4">
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                <Clock className="h-4 w-4" />
                Desde
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="h-14 w-full rounded-xl border bg-white px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="rounded-xl border bg-white p-4">
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                <Clock className="h-4 w-4" />
                Hasta
              </label>

              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="h-14 w-full rounded-xl border bg-white px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>

            <Button type="button" onClick={handleSubmit} disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {scheduleId ? "Actualizar agenda" : "Guardar agenda"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
