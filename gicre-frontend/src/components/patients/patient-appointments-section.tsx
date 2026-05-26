"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Building2, Clock, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { DayPicker } from "react-day-picker";
import { es } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import { DoctorScheduleDialog } from "@/components/users/doctor-schedule-dialog";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  patient: any;
  doctorId: number | string;
  currentUser: any;
}

export function PatientAppointmentsSection({
  patient,
  doctorId,
  currentUser,
}: Props) {
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [selectedCenterForSchedule, setSelectedCenterForSchedule] =
    useState<any>(null);
  const [centers, setCenters] = useState<any[]>([]);
  const [selectedCenter, setSelectedCenter] = useState<any>(null);
  const [schedule, setSchedule] = useState<any>(null);

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [causa, setCausa] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [patientAppointments, setPatientAppointments] = useState<any[]>([]);
  const loadPatientAppointments = async () => {
    if (!patient?.id) return;

    const response = await api.get(`/patients/${patient.id}/appointments`);
    setPatientAppointments(response.data);
  };

  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [appointmentDetailOpen, setAppointmentDetailOpen] = useState(false);
  const [checkingSchedules, setCheckingSchedules] = useState(true);
  const [centerSchedules, setCenterSchedules] = useState<
    Record<number, boolean>
  >({});

  const getAppointmentOnDate = (date: Date) => {
    const dateString = date.toISOString().slice(0, 10);

    return patientAppointments.find(
      (appointment) =>
        appointment.appointment_date?.slice(0, 10) === dateString,
    );
  };
  useEffect(() => {
    loadPatientAppointments();
  }, [patient?.id]);

  const patientAppointmentDates = patientAppointments.map((appointment) =>
    appointment.appointment_date?.slice(0, 10),
  );

  const hasAppointmentOnDate = (date: Date) => {
    const dateString = date.toISOString().slice(0, 10);
    return patientAppointmentDates.includes(dateString);
  };

  useEffect(() => {
    refreshCentersSchedules();
  }, [doctorId]);

  const loadSchedule = async (center: any) => {
    try {
      setLoading(true);
      setSelectedCenter(center);
      setSchedule(null);
      setSelectedDate(undefined);
      setSelectedTime("");

      const response = await api.get(
        `/doctor-schedules/doctor/${doctorId}/center/${center.id}`,
      );

      setSchedule(response.data);
    } catch (error) {
      toast.error("Este médico no tiene agenda configurada en este centro.");
    } finally {
      setLoading(false);
    }
  };

  const startDate = schedule?.start_date
    ? new Date(`${schedule.start_date}T00:00:00`)
    : undefined;

  const endDate = schedule?.end_date
    ? new Date(`${schedule.end_date}T00:00:00`)
    : undefined;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isPastDay = (date: Date) => {
    const current = new Date(date);
    current.setHours(0, 0, 0, 0);

    return current < today;
  };

  const isAvailableDay = (date: Date) => {
    if (!schedule || !startDate || !endDate) return false;

    if (date < startDate || date > endDate) return false;

    const dayName = date
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase();

    return schedule.days_of_week.includes(dayName);
  };

  const isSelectableDay = (date: Date) => {
    return isAvailableDay(date) && !isPastDay(date);
  };

  const disabledDays = (date: Date) => {
    const existingAppointment = getAppointmentOnDate(date);

    if (existingAppointment) {
      return false;
    }

    return !isSelectableDay(date);
  };

  const availableTimes = useMemo(() => {
    if (!schedule) return [];

    const slots: string[] = [];

    const [startHour, startMinute] = schedule.start_time.split(":").map(Number);
    const [endHour, endMinute] = schedule.end_time.split(":").map(Number);

    const current = new Date();
    current.setHours(startHour, startMinute, 0, 0);

    const end = new Date();
    end.setHours(endHour, endMinute, 0, 0);

    while (current < end) {
      const hh = String(current.getHours()).padStart(2, "0");
      const mm = String(current.getMinutes()).padStart(2, "0");

      slots.push(`${hh}:${mm}:00`);

      current.setMinutes(current.getMinutes() + 30);
    }

    return slots;
  }, [schedule]);

  const handleDayClick = (date: Date | undefined) => {
    if (!date) return;

    // Vérifie si une cita existe déjà
    const existingAppointment = getAppointmentOnDate(date);

    if (existingAppointment) {
      setSelectedAppointment(existingAppointment);
      setAppointmentDetailOpen(true);
      return;
    }

    // Empêche les jours non disponibles
    if (!isAvailableDay(date)) {
      toast.error("El médico no trabaja este día en este centro.");
      return;
    }

    // Empêche créer une cita dans le passé
    if (isPastDay(date)) {
      toast.error("No se puede crear una cita para una fecha pasada.");
      return;
    }

    // Jour valide pour nouvelle cita
    setSelectedDate(date);
    setSelectedTime("");
  };

  const openAppointmentModalWithoutTime = () => {
    setSelectedTime("");
    setCausa("");
    setModalOpen(true);
  };

  const openAppointmentModal = (time: string) => {
    setSelectedTime(time);
    setCausa("");
    setModalOpen(true);
  };

  const handleCreateAppointment = async () => {
    if (!selectedDate || !selectedCenter) return;

    if (!causa.trim()) {
      toast.error("Debe escribir la causa de la cita.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/appointments", {
        patient_id: patient.id,
        doctor_id: doctorId,
        center_id: selectedCenter.id,
        appointment_date: selectedDate.toISOString().slice(0, 10),
        appointment_time: selectedTime || null,
        reason: causa,
      });

      toast.success("Cita creada correctamente");
      await loadPatientAppointments();
      setSelectedDate(undefined);
      setSelectedTime("");
      setModalOpen(false);
      setCausa("");
    } catch (error) {
      console.error(error);
      toast.error("Error al crear la cita");
    } finally {
      setSaving(false);
    }
  };

  const formattedSelectedDate = selectedDate
    ? selectedDate.toLocaleDateString("es-DO", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";
  const appointmentStatusLabels: Record<string, string> = {
    scheduled: "Programada",
    confirmed: "Confirmada",
    checked_in: "Paciente registrado",
    in_progress: "En consulta",
    completed: "Completada",
    cancelled: "Cancelada",
    no_show: "No asistió",
  };

  const refreshCentersSchedules = async () => {
    try {
      setCheckingSchedules(true);

      const response = await api.get("/doctor/me/centers");
      const centersData = response.data;

      setCenters(centersData);

      const scheduleStatus: Record<number, boolean> = {};

      await Promise.all(
        centersData.map(async (center: any) => {
          try {
            const scheduleResponse = await api.get(
              `/doctor-schedules/doctor/${doctorId}/center/${center.id}`,
            );

            scheduleStatus[center.id] = Boolean(
              scheduleResponse.data &&
              scheduleResponse.data.id &&
              scheduleResponse.data.active,
            );
          } catch {
            scheduleStatus[center.id] = false;
          }
        }),
      );

      setCenterSchedules(scheduleStatus);
    } finally {
      setCheckingSchedules(false);
    }
  };
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h3 className="flex items-center gap-2 text-3xl font-bold text-primary">
          <CalendarDays className="h-7 w-7" />
          Gestión de citas
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Seleccione el centro médico, el día disponible y luego la hora para
          crear la cita.
        </p>
      </div>

      <div>
        <h4 className="mb-3 text-lg font-bold text-primary">
          Centros médicos disponibles
        </h4>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {centers.map((center) => {
            const hasSchedule = centerSchedules[center.id] === true;
            const canCreateSchedule =
              currentUser?.role === "doctor" && !hasSchedule;
            const isDisabled =
              checkingSchedules || (!hasSchedule && !canCreateSchedule);

            return (
              <button
                key={center.id}
                type="button"
                disabled={isDisabled}
                onClick={() => {
                  if (hasSchedule) {
                    loadSchedule(center);
                    return;
                  }

                  if (canCreateSchedule) {
                    setSelectedCenterForSchedule(center);
                    setScheduleDialogOpen(true);
                  }
                }}
                className={`rounded-xl border p-3 text-left shadow-sm transition min-h-[95px] ${
                  selectedCenter?.id === center.id
                    ? "border-primary bg-blue-50"
                    : ""
                } ${
                  hasSchedule || canCreateSchedule
                    ? "bg-white hover:border-primary hover:bg-blue-50"
                    : "cursor-not-allowed bg-slate-100 opacity-60"
                }`}
              >
                <div className="flex items-start gap-2">
                  <Building2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      hasSchedule || canCreateSchedule
                        ? "text-primary"
                        : "text-slate-400"
                    }`}
                  />

                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-bold ${
                        hasSchedule || canCreateSchedule
                          ? "text-primary"
                          : "text-slate-500"
                      }`}
                    >
                      {center.name}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {checkingSchedules
                        ? "Verificando..."
                        : hasSchedule
                          ? "Ver calendario"
                          : canCreateSchedule
                            ? "Crear agenda"
                            : "Sin agenda"}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-primary">
          <Loader2 className="h-5 w-5 animate-spin" />
          Cargando agenda...
        </div>
      )}

      {schedule && (
        <div className="rounded-2xl border bg-slate-50 p-5">
          <div className="mb-5">
            <h4 className="text-2xl font-bold text-primary">
              Calendario disponible en {selectedCenter?.name}
            </h4>

            <p className="text-sm text-muted-foreground">
              Disponible desde {schedule.start_date} hasta {schedule.end_date}
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={handleDayClick}
                disabled={disabledDays}
                startMonth={startDate}
                endMonth={endDate}
                locale={es}
                className="gicre-calendar"
                modifiers={{
                  available: (date) => isAvailableDay(date),
                  pastAvailable: (date) =>
                    isAvailableDay(date) && isPastDay(date),
                  appointment: (date) => hasAppointmentOnDate(date),
                }}
                modifiersClassNames={{
                  available: "gicre-available-day",
                  pastAvailable: "gicre-past-available-day",
                  appointment: "gicre-appointment-day",
                }}
              />
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="mb-5">
                <h4 className="flex items-center gap-2 text-xl font-bold text-primary">
                  <Clock className="h-5 w-5" />
                  Horas disponibles
                </h4>

                <p className="text-sm text-muted-foreground">
                  Horario del médico: {schedule.start_time.slice(0, 5)} -{" "}
                  {schedule.end_time.slice(0, 5)}
                </p>
              </div>

              {!selectedDate ? (
                <div className="rounded-xl border border-dashed bg-slate-50 p-6 text-center text-sm text-muted-foreground">
                  Seleccione un día disponible en el calendario.
                </div>
              ) : (
                <>
                  <p className="mb-4 font-semibold text-primary">
                    Fecha seleccionada: {formattedSelectedDate}
                  </p>
                  <div className="mb-4 flex justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={openAppointmentModalWithoutTime}
                      className="h-14 rounded-2xl px-8 text-base font-bold shadow-md transition hover:scale-[1.02]"
                    >
                      + Crear cita sin hora
                    </Button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {availableTimes.map((time) => (
                      <button
                        key={time.slice(0, 5)}
                        type="button"
                        onClick={() => openAppointmentModal(time)}
                        className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                          selectedTime === time
                            ? "border-primary bg-primary text-white"
                            : "bg-white text-primary hover:bg-blue-50"
                        }`}
                      >
                        {time.slice(0, 5)}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary">Crear cita</h3>

                <p className="text-sm text-muted-foreground">
                  {patient.first_name} {patient.last_name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-5 grid gap-4 md:grid-cols-2">
              <Info label="Centro médico" value={selectedCenter?.name} />
              <Info label="Fecha" value={formattedSelectedDate} />
              <Info label="Hora" value={selectedTime || "Sin hora definida"} />
              <Info label="Doctor" value={currentUser?.name || "Cargando..."} />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-primary">
                Causa de la cita <span className="text-red-500">*</span>
              </label>

              <Input
                value={causa}
                onChange={(e) => setCausa(e.target.value)}
                placeholder="Ej: Consulta, dolor, seguimiento..."
                className="h-12 rounded-xl bg-white"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
              >
                Cancelar
              </Button>

              <Button
                type="button"
                onClick={handleCreateAppointment}
                disabled={saving}
              >
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Guardar cita
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETALLE CITA */}
      {appointmentDetailOpen && selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b pb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary">
                  Detalle de la cita
                </h3>

                <p className="text-sm text-muted-foreground">
                  Información de la cita registrada
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAppointmentDetailOpen(false)}
                className="rounded-full p-2 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Info
                label="Paciente"
                value={`${patient.first_name} ${patient.last_name}`}
              />

              <Info label="Centro médico" value={selectedCenter?.name} />

              <Info
                label="Fecha"
                value={selectedAppointment.appointment_date?.slice(0, 10)}
              />

              <Info label="Hora" value={selectedAppointment.appointment_time} />

              <Info label="Causa" value={selectedAppointment.reason} />

              <Info
                label="Estado"
                value={
                  appointmentStatusLabels[selectedAppointment.status] ||
                  selectedAppointment.status
                }
              />

              <Info
                label="Creado por"
                value={selectedAppointment.creator?.name || "No registrado"}
              />

              <Info
                label="Fecha creación"
                value={new Date(selectedAppointment.created_at).toLocaleString(
                  "es-DO",
                )}
              />
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                variant="outline"
                onClick={() => setAppointmentDetailOpen(false)}
              >
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      )}

      <DoctorScheduleDialog
        open={scheduleDialogOpen}
        onOpenChange={(open) => {
          setScheduleDialogOpen(open);

          if (!open) {
            refreshCentersSchedules();
          }
        }}
        doctorId={doctorId}
        doctorName={currentUser?.name || ""}
        center={selectedCenterForSchedule}
      />
    </div>
  );
}

function Info({ label, value }: { label: string; value?: any }) {
  return (
    <div className="rounded-xl border bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-semibold text-primary">
        {value || "No registrado"}
      </p>
    </div>
  );
}
