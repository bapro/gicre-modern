"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Activity, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Credenciales inválidas o usuario inactivo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="absolute inset-0 medical-soft-gradient" />
      <div className="absolute -left-24 top-16 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-20 bottom-10 size-80 rounded-full bg-success/10 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/70 bg-white shadow-medical md:grid-cols-[1.05fr_0.95fr]">
        <section className="medical-gradient hidden flex-col justify-between p-10 text-white md:flex">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/gicre-logo.png"
                  alt="GICRE"
                  width={70}
                  height={70}
                  className="object-contain"
                  priority
                />

                <div>
                  <h1 className="text-4xl font-bold text-white">GICRE</h1>

                  <p className="text-blue-100">
                    Gestión Integral de Consultas y Recetas Electronicas
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14 max-w-md">
              <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent ring-1 ring-white/15">
                Acceso seguro hospitalario
              </p>
              <h2 className="text-4xl font-bold leading-tight">
                Administra pacientes, usuarios y procesos médicos desde un solo
                lugar.
              </h2>
              <p className="mt-5 text-sm leading-6 text-white/75">
                Plataforma diseñada para clínicas, doctores y centros médicos
                con una experiencia visual limpia, confiable y profesional.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <ShieldCheck className="mb-3 size-5 text-accent" />
              <p className="font-semibold">Seguridad</p>
              <p className="mt-1 text-xs text-white/65">
                Acceso protegido por credenciales.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <Activity className="mb-3 size-5 text-accent" />
              <p className="font-semibold">Operación clínica</p>
              <p className="mt-1 text-xs text-white/65">
                Gestión médica centralizada.
              </p>
            </div>
          </div>
        </section>

        <Card className="border-0 bg-white px-2 py-8 shadow-none md:px-6 md:py-12">
          <CardContent className="mx-auto w-full max-w-md">
            <div className="mb-8 text-center md:text-left">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary md:mx-0">
                <LockKeyhole className="size-7" />
              </div>
              <h2 className="text-3xl font-bold text-primary">
                Iniciar sesión
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Ingresa tus credenciales para acceder al panel GICRE.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="rounded-xl border border-danger/20 bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="pl-11 pt-2"
                    type="email"
                    placeholder="correo@clinica.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">
                  Contraseña
                </label>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="pl-11 pt-2"
                    type="password"
                    placeholder="Tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              <Button
                className="h-12 w-full rounded-xl text-base shadow-soft"
                type="submit"
                disabled={loading}
              >
                {loading ? "Ingresando..." : "Ingresar al sistema"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
