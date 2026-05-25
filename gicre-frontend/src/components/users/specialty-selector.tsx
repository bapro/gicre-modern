"use client";

import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface Specialty {
  id: number;
  name: string;
}

interface Props {
  value?: number;
  onChange: (value: number) => void;
  options: Specialty[];
}

export function SpecialtySelector({ value, onChange, options }: Props) {
  const [open, setOpen] = useState(false);
  const selectedSpecialty = options.find((item) => item.id === value);

  return (
    <div className="relative w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            className="h-14 w-full justify-between rounded-xl bg-white px-3 pt-6 pb-2 text-left font-normal"
          >
            <span
              className={cn(
                "truncate",
                selectedSpecialty ? "text-foreground" : "text-transparent",
              )}
            >
              {selectedSpecialty?.name || "Especialidad"}
            </span>

            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[320px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Buscar especialidad..." />

            <CommandList>
              <CommandEmpty>No se encontraron resultados.</CommandEmpty>

              <CommandGroup className="max-h-64 overflow-auto">
                {options.map((specialty) => (
                  <CommandItem
                    key={specialty.id}
                    value={specialty.name}
                    onSelect={() => {
                      onChange(specialty.id);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === specialty.id ? "opacity-100" : "opacity-0",
                      )}
                    />

                    {specialty.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <label
        className={cn(
          "pointer-events-none absolute left-3 rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 px-1 transition-all duration-300",
          selectedSpecialty || open
            ? "top-1.5 text-xs text-primary"
            : "top-4 text-sm text-muted-foreground",
        )}
      >
        Especialidad
      </label>
    </div>
  );
}
