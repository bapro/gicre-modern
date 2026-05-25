"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { usersService } from "@/services/usersService";
import UserForm from "@/components/users/user-form";
import { Button } from "@/components/ui/button";

export default function EditUserPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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
        <Link href={`/dashboard/users/${id}`}>
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-primary">Editar usuario</h1>
          <p className="text-sm text-muted-foreground">
            Actualiza la información del médico
          </p>
        </div>
      </div>

      <UserForm
        mode="edit"
        userId={id}
        initialData={user}
        onSuccess={() => router.push(`/dashboard/users/${id}`)}
      />
    </div>
  );
}
