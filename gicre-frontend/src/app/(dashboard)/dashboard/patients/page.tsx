import { Plus, Search, Stethoscope } from "lucide-react";

export default function PatientsPage() {
  const patients = [
    { id: 1, nombre: "Juan Pérez", edad: 45, telefono: "809-555-1234", estado: "Activo" },
    { id: 2, nombre: "María Gómez", edad: 32, telefono: "809-555-5678", estado: "Pendiente" },
    { id: 3, nombre: "Carlos Rodríguez", edad: 60, telefono: "809-555-9999", estado: "Urgente" },
  ];

  const badgeClass = {
    Activo: "bg-success/10 text-success ring-success/20",
    Pendiente: "bg-accent/30 text-yellow-800 ring-accent/40",
    Urgente: "bg-danger/10 text-danger ring-danger/20",
  } as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Stethoscope className="size-6" />
          </div>
          <h1 className="text-3xl font-bold text-primary">Pacientes</h1>
          <p className="mt-1 text-sm text-muted-foreground">Gestión general de pacientes del centro médico</p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90">
          <Plus className="size-4" />
          Nuevo paciente
        </button>
      </div>

      <div className="medical-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-border/70 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-bold text-foreground">Listado de pacientes</h2>
            <p className="text-sm text-muted-foreground">Consulta rápida de pacientes registrados</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              className="h-10 w-full rounded-xl border border-border bg-white pl-10 pr-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              placeholder="Buscar paciente..."
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="p-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">Nombre</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">Edad</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">Teléfono</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/70">
              {patients.map((patient) => (
                <tr key={patient.id} className="transition hover:bg-primary/5">
                  <td className="p-4 font-semibold text-foreground">{patient.nombre}</td>
                  <td className="p-4 text-muted-foreground">{patient.edad}</td>
                  <td className="p-4 text-muted-foreground">{patient.telefono}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${badgeClass[patient.estado as keyof typeof badgeClass]}`}>
                      {patient.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
