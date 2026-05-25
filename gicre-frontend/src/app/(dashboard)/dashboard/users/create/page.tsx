import UserForm from "@/components/users/user-form";

export default function CreateUserPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary">Crear usuario</h1>

        <p className="text-sm text-muted-foreground">
          Registrar un nuevo usuario en el sistema
        </p>
      </div>

      <UserForm />
    </div>
  );
}
