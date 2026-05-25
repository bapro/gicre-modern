import Link from "next/link";
import { CalendarCheck, ChevronRight, ClipboardList, Stethoscope, UsersRound } from "lucide-react";

const cards = [
  {
    title: "Pacientes",
    description: "Gestionar pacientes del sistema",
    href: "/dashboard/patients",
    icon: Stethoscope,
    metric: "Gestión clínica",
  },
  {
    title: "Usuarios",
    description: "Crear médicos, asistentes y administradores",
    href: "/dashboard/users/create",
    icon: UsersRound,
    metric: "Control de acceso",
  },
  {
    title: "Operaciones",
    description: "Seguimiento de procesos internos",
    href: "/dashboard",
    icon: ClipboardList,
    metric: "Panel operativo",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="medical-gradient relative overflow-hidden rounded-3xl p-8 text-white shadow-medical">
        <div className="absolute right-0 top-0 size-56 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent ring-1 ring-white/15">
            <CalendarCheck className="size-4" />
            Panel clínico activo
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">Bienvenido al centro de control GICRE</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
            Administra usuarios, pacientes y procesos médicos desde una interfaz moderna, clara y preparada para el entorno hospitalario.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="medical-card group p-6 transition hover:-translate-y-1 hover:shadow-medical"
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
                <ChevronRight className="size-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wide text-success">{card.metric}</p>
              <h2 className="mt-2 text-xl font-bold text-foreground">{card.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{card.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
