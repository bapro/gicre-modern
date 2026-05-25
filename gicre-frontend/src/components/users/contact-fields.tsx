import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control } from "react-hook-form";
import { useState } from "react";
import { FormValues } from "./user-form";

interface Props {
  control: Control<FormValues>;
}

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
          className="h-14 w-full rounded-xl border border-input bg-white px-3 pt-6 pb-2 text-sm"
        />
      </FormControl>

      <label
        className={`absolute left-3 rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 px-1 transition-all duration-300 ${
          floating
            ? "top-1.5 text-xs text-primary"
            : "top-4 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </label>

      <FormMessage />
    </FormItem>
  );
}

export function ContactFields({ control }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Información de contacto</h2>
        <p className="text-sm text-muted-foreground">
          Información telefónica y cédula
        </p>
      </div>

      <div className="grid gap-2 md:grid-cols-3">
        <FormField
          control={control}
          name="phone"
          render={({ field }) => (
            <FloatingInput field={field} label="Teléfono" />
          )}
        />

        <FormField
          control={control}
          name="whatsapp"
          render={({ field }) => {
            const hasValue = field.value && field.value.length > 0;

            return (
              <FormItem className="relative w-full">
                <FormControl>
                  <div className="flex h-14 overflow-hidden rounded-xl border border-input bg-white">
                    <div className="flex items-center border-r bg-muted px-3 text-sm text-muted-foreground">
                      https://wa.me/+1
                    </div>

                    <Input
                      {...field}
                      placeholder=" "
                      className="h-full flex-1 rounded-none border-0 bg-transparent px-3 pt-6 pb-2 text-sm focus-visible:ring-0"
                    />
                  </div>
                </FormControl>

                <label
                  className={`absolute rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 px-1 transition-all duration-300 ${
                    hasValue
                      ? "left-[125px] top-1.5 text-xs text-primary"
                      : "left-[125px] top-4 text-sm text-muted-foreground"
                  }`}
                >
                  WhatsApp
                </label>

                <FormMessage />
              </FormItem>
            );
          }}
        />

        <FormField
          control={control}
          name="cedula"
          render={({ field }) => <FloatingInput field={field} label="Cédula" />}
        />
      </div>
    </div>
  );
}
