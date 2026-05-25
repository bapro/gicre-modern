"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { LogOut, Settings, UserRound } from "lucide-react";

export function UserMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-3 rounded-2xl border border-border/80 bg-white px-3 py-2 text-sm shadow-sm transition hover:border-primary/30 hover:shadow-soft">
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-xs font-bold text-white shadow-soft">
          {user?.email?.charAt(0).toUpperCase()}
        </div>

        <div className="hidden text-left sm:block">
          <div className="text-sm font-semibold text-foreground">{user?.name || "Usuario"}</div>
          <div className="text-xs text-muted-foreground">{user?.email}</div>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 rounded-xl border-border/80">
        <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
          <UserRound className="mr-2 size-4" />
          Perfil
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => router.push("/dashboard/settings")}>
          <Settings className="mr-2 size-4" />
          Configuración
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="text-danger focus:text-danger"
        >
          <LogOut className="mr-2 size-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
