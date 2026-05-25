import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Control } from "react-hook-form";
import { FormValues } from "./user-form";

interface Props {
  control: Control<FormValues>;
}

/**
 * Floating label input (Tailwind peer system)
 */

function FloatingInput({
  field,
  label,
  type = "text",
}: {
  field: any;
  label: string;
  type?: string;
}) {
  const [focused, setFocused] = useState(false);

  const hasValue = field.value && field.value.length > 0;
  const floating = focused || hasValue;

  return (
    <FormItem className="relative w-full">
      <FormControl>
        <Input
          {...field}
          type={type}
          placeholder=" "
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            field.onBlur();
          }}
          className="
            h-14 w-full
            rounded-xl border border-input
            bg-white backdrop-blur
            px-3 pt-6 pb-2 text-sm

            transition-all duration-300

            focus-visible:border-primary/40
            focus-visible:ring-4 focus-visible:ring-primary/10
          "
        />
      </FormControl>

      {/* LABEL */}
      <label
        className={`
          absolute left-3 px-1 rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 backdrop-blur
          pointer-events-none transition-all duration-300 ease-out

          ${
            floating
              ? "top-1.5 text-xs text-primary scale-[0.95]"
              : "top-4 text-sm text-muted-foreground"
          }
        `}
      >
        {label}
      </label>

      <FormMessage />
    </FormItem>
  );
}

export function PersonalInfoFields({ control }: Props) {
  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="space-y-1">
        <h2 className="text-base font-semibold">Información personal</h2>
        <p className="text-xs text-muted-foreground">
          Datos básicos del usuario
        </p>
      </div>

      {/* GRID */}
      <div className="grid  md:grid-cols-3 gap-4">
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FloatingInput field={field} label="Nombre completo" type="text" />
          )}
        />

        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FloatingInput
              field={field}
              label="Correo electrónico"
              type="email"
            />
          )}
        />
      </div>
    </div>
  );
}
