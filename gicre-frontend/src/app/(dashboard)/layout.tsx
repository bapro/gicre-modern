"use client";

import { ReactNode, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { UserMenu } from "@/components/user-menu";
import {
  Activity,
  CalendarDays,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Stethoscope,
  UsersRound,
  Bed,
  Siren,
  MoreHorizontal,
} from "lucide-react";

const sidebarItems = [
  { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { href: "/dashboard/users/create", label: "Usuarios", icon: UsersRound },
  { href: "/dashboard/patients", label: "Pacientes", icon: Stethoscope },
];

const topItems = [
  {
    href: "/dashboard/appointments",
    label: "Citas de hoy",
    icon: CalendarDays,
    badge: "44",
  },
  { href: "/dashboard/requests", label: "Solicitudes", icon: ClipboardList },
  { href: "/dashboard/billing", label: "Facturación", icon: CreditCard },
  { href: "/dashboard/patients", label: "Paciente", icon: Stethoscope },
  { href: "/dashboard/hospitalization", label: "Hospitalización", icon: Bed },
  { href: "/dashboard/emergency", label: "Emergencia", icon: Siren },
  { href: "/dashboard/more", label: "Más", icon: MoreHorizontal },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="medical-card flex items-center gap-3 px-6 py-4 text-primary">
          <Activity className="size-5 animate-pulse" />
          <span className="text-sm font-semibold">
            Cargando panel clínico...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="medical-gradient fixed inset-y-0 left-0 z-20 hidden w-72 flex-col border-r border-sidebar-border p-5 text-sidebar-foreground md:flex">
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/10">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white shadow-soft">
            <Image src="/gicre-logo.png" alt="GICRE" width={38} height={38} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide text-white">
              GICRE
            </h1>
            <p className="text-xs text-white/70">
              Gestión Integral de Consultas y Recetas Electronicas
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`medical-nav-link ${active ? "medical-nav-link-active" : ""}`}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/10 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Estado del sistema
          </p>
          <div className="mt-3 flex items-center gap-2 text-sm font-medium text-white">
            <span className="size-2.5 rounded-full bg-success ring-4 ring-white/10" />
            Plataforma activa
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col md:pl-72">
        <header className="sticky top-0 z-10 border-b border-border/70 bg-white/95 backdrop-blur-xl">
          <div className="flex h-20 items-center justify-between px-5 md:px-8">
            <div className="flex items-center gap-4">
              <nav className="hidden items-center gap-1 xl:flex">
                {topItems.map((item) => {
                  const Icon = item.icon;
                  const active = pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                        active
                          ? "bg-primary text-white shadow-soft"
                          : "text-primary hover:bg-secondary"
                      }`}
                    >
                      <Icon className="size-4" />
                      {item.label}
                      {item.badge && (
                        <span className="rounded-full bg-danger px-2 py-0.5 text-xs font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <UserMenu />
          </div>

          <div className="flex h-[4px] w-full">
            <div className="basis-[20%] bg-[#1d4ed8]" />
            <div className="basis-[20%] bg-[#facc15]" />
            <div className="basis-[30%] bg-[#16a34a]" />
            <div className="basis-[30%] bg-[#dc2626]" />
          </div>
        </header>

        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
