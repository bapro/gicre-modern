"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye, Pencil, UserCheck } from "lucide-react";

import { usersService } from "@/services/usersService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tabs = [
  { key: "doctor", label: "Médico" },
  { key: "medical_assistant", label: "Asistente Médico" },
  { key: "nurse", label: "Enfermera" },
  { key: "pharmacy_internal", label: "Farmacia Interna" },
  { key: "center_admin", label: "Admin Centro" },
  { key: "super_admin", label: "Super Admin" },
];

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("doctor");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await usersService.getAll();
        setUsers(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Error loading users:", error);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchRole = user.role === activeTab;
      const text =
        `${user.name || ""} ${user.email || ""} ${user.exequatur || ""}`.toLowerCase();
      return matchRole && text.includes(search.toLowerCase());
    });
  }, [users, activeTab, search]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-gradient-to-r from-blue-50 via-white to-yellow-50 p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-primary">Usuarios</h1>
            <p className="mt-2 text-sm font-medium text-cyan-600">
              {users.length} usuarios registrados
            </p>
          </div>

          <Link href="/dashboard/users/create">
            <Button className="gap-2 rounded-xl">
              <Plus className="h-4 w-4" />
              Crear usuario
            </Button>
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-wrap gap-2 border-b pb-3">
          {tabs.map((tab) => {
            const count = users.filter((u) => u.role === tab.key).length;
            const active = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slate-50 text-primary hover:bg-blue-50"
                }`}
              >
                {tab.label}
                <span className="ml-2 rounded-full bg-white/20 px-2 text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            Mostrando {filteredUsers.length} registros
          </p>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar usuario..."
              className="h-10 w-full rounded-xl border bg-white pl-9 pr-3 outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-blue-100 to-green-100 text-primary">
              <tr>
                <th className="px-4 py-3 text-left">Id</th>
                <th className="px-4 py-3 text-left">Nombres</th>
                <th className="px-4 py-3 text-left">Perfil</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    Cargando usuarios...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    No hay usuarios en esta categoría.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="border-t even:bg-slate-50/70">
                    <td className="px-4 py-3">{user.id}</td>

                    <td className="px-4 py-3">
                      <Link
                        href={`/dashboard/users/${user.id}`}
                        className="font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        {user.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <UserCheck className="h-5 w-5 text-green-600" />
                        <span>
                          {user.role}
                          {user.specialty?.name
                            ? ` ${user.specialty.name}`
                            : ""}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <Badge variant={user.active ? "default" : "secondary"}>
                        {user.active ? "Activado" : "Inactivo"}
                      </Badge>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link href={`/dashboard/users/${user.id}`}>
                          <Button variant="outline" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>

                        <Link href={`/dashboard/users/${user.id}/edit`}>
                          <Button variant="outline" size="icon">
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
