"use client";

import { useEffect, useMemo, useState } from "react";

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

import { Badge } from "@/components/ui/badge";

import { medicalCentersService } from "@/services/medicalCentersService";

interface Center {
  id: number;
  name: string;
}

interface Props {
  value: number[];
  onChange: (value: number[]) => void;
  single?: boolean;
}

export function CenterSelector({ value, onChange, single = false }: Props) {
  const [open, setOpen] = useState(false);

  const [centers, setCenters] = useState<Center[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCenters = async () => {
      try {
        const data = await medicalCentersService.getAll();

        setCenters(data);
      } catch (error) {
        console.error("Error loading centers:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCenters();
  }, []);

  const selectedCenters = useMemo(() => {
    return centers.filter((center) => value.includes(center.id));
  }, [centers, value]);

  const toggleCenter = (centerId: number) => {
    if (single) {
      onChange([centerId]);

      setOpen(false);

      return;
    }

    if (value.includes(centerId)) {
      onChange(value.filter((id) => id !== centerId));
    } else {
      onChange([...value, centerId]);
    }
  };

  const selectAll = () => {
    onChange(centers.map((center) => center.id));
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div className="relative w-[320px] space-y-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            className="h-14 w-full justify-between rounded-xl bg-white px-3 pt-4 pb-1 font-normal"
          >
            <span
              className={cn(
                "truncate text-left",
                selectedCenters.length > 0
                  ? "text-foreground"
                  : "text-transparent",
              )}
            >
              {selectedCenters.length > 0
                ? `${selectedCenters.length} centro(s) seleccionado(s)`
                : "Seleccione Centro Médico"}
            </span>

            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[380px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Buscar centro..." />

            <CommandList>
              <CommandEmpty>No se encontraron centros</CommandEmpty>

              {!single && (
                <div className="flex items-center justify-between border-b p-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={selectAll}
                  >
                    Seleccionar todos
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={clearAll}
                  >
                    Limpiar
                  </Button>
                </div>
              )}

              <CommandGroup className="max-h-64 overflow-auto">
                {loading ? (
                  <div className="p-4 text-sm text-muted-foreground">
                    Cargando centros...
                  </div>
                ) : (
                  centers.map((center) => {
                    const selected = value.includes(center.id);

                    return (
                      <CommandItem
                        key={center.id}
                        value={center.name}
                        onSelect={() => toggleCenter(center.id)}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            selected ? "opacity-100" : "opacity-0",
                          )}
                        />

                        {center.name}
                      </CommandItem>
                    );
                  })
                )}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <label
        className={cn(
          "pointer-events-none absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300",
          selectedCenters.length > 0 || open
            ? "top-1 text-xs text-primary"
            : "top-[18px] text-sm text-muted-foreground",
        )}
      >
        Centro médico
      </label>
      {selectedCenters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedCenters.map((center) => (
            <Badge
              key={center.id}
              variant="secondary"
              className="rounded-full px-3 py-1"
            >
              {center.name}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
