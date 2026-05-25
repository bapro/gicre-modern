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
import { insuranceService } from "@/services/insuranceService";

interface Insurance {
  id: number;
  name: string;
}

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
}

export function InsuranceSelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [insurances, setInsurances] = useState<Insurance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsurances = async () => {
      try {
        const data = await insuranceService.getAll();
        setInsurances(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsurances();
  }, []);

  const selectedInsurances = useMemo(() => {
    return insurances.filter((insurance) =>
      value.includes(insurance.id.toString()),
    );
  }, [insurances, value]);

  const toggleInsurance = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const selectAll = () => {
    onChange(insurances.map((i) => i.id.toString()));
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div className="space-y-3">
      <div className="relative w-[320px]">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="h-14 w-[320px] justify-between rounded-xl bg-white px-3 pt-6 pb-2 font-normal"
            >
              <span
                className={cn(
                  "truncate text-left",
                  selectedInsurances.length > 0
                    ? "text-foreground"
                    : "text-transparent",
                )}
              >
                {selectedInsurances.length > 0
                  ? `${selectedInsurances.length} seguros seleccionados`
                  : "Seguro médico"}
              </span>

              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-[360px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Buscar seguro..." />

              <CommandList>
                <CommandEmpty>No se encontraron resultados</CommandEmpty>

                <div className="flex items-center justify-between border-b p-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={selectAll}
                  >
                    Seleccionar todo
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

                <CommandGroup className="max-h-64 overflow-auto">
                  {loading ? (
                    <div className="p-4 text-sm text-muted-foreground">
                      Cargando seguros...
                    </div>
                  ) : (
                    insurances.map((insurance) => (
                      <CommandItem
                        key={insurance.id}
                        value={insurance.name}
                        onSelect={() =>
                          toggleInsurance(insurance.id.toString())
                        }
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            value.includes(insurance.id.toString())
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />

                        {insurance.name}
                      </CommandItem>
                    ))
                  )}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        <label
          className={cn(
            "pointer-events-none absolute left-3 rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 px-1 transition-all duration-300",
            selectedInsurances.length > 0 || open
              ? "top-1.5 text-xs text-primary"
              : "top-4 text-sm text-muted-foreground",
          )}
        >
          Seguro médico
        </label>
      </div>

      {selectedInsurances.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedInsurances.map((insurance) => (
            <Badge
              key={insurance.id}
              variant="secondary"
              className="rounded-full px-3 py-1"
            >
              {insurance.name}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
