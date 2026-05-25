"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { exequaturService } from "@/services/exequaturService";

interface ExequaturResult {
  id: number;
  name: string;
  exeq: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSelectDoctor: (doctor: ExequaturResult) => void;
  onClearDoctor?: () => void;
}

function FloatingInput({
  value,
  onChange,
  label,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}) {
  const floating = value.length > 0;

  return (
    <div className="relative w-full">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? " "}
        className="h-14 rounded-xl bg-white px-3 pt-6 pb-2"
      />

      <label
        className={`pointer-events-none absolute left-3 rounded-md absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 px-1 transition-all duration-300 ${
          floating
            ? "top-1.5 text-xs text-primary"
            : "top-4 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

export function ExequaturSearch({
  value,
  onChange,
  onSelectDoctor,
  onClearDoctor,
}: Props) {
  const [results, setResults] = useState<ExequaturResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [limit, setLimit] = useState(20);
  const [nameFilter, setNameFilter] = useState("");

  const [hasUserTyped, setHasUserTyped] = useState(false);

  useEffect(() => {
    if (!hasUserTyped) {
      return;
    }

    if (!value || value.length < 2) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await exequaturService.search(value, limit);
        setResults(data);
      } catch (error) {
        console.error(error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [value, limit, hasUserTyped]);

  const filteredResults = results.filter((doc) =>
    doc.name.toLowerCase().includes(nameFilter.toLowerCase()),
  );

  return (
    <div className="relative max-w-fullace-y-3">
      <FloatingInput
        value={value}
        label="Exequatur"
        placeholder=" "
        onChange={(newValue) => {
          setHasUserTyped(true);
          onChange(newValue);
          setLimit(20);
          setResults([]);
          setNameFilter("");

          if (onClearDoctor) {
            onClearDoctor();
          }
        }}
      />

      {results.length > 0 && (
        <FloatingInput
          value={nameFilter}
          label="Filtrar por nombre"
          placeholder=" "
          onChange={(newValue) => setNameFilter(newValue)}
        />
      )}

      {filteredResults.length > 0 && (
        <div className="absolute z-50 mt-2 max-h-64 w-full overflow-auto rounded-xl border bg-white shadow-md">
          {filteredResults.map((doctor) => (
            <button
              key={doctor.id}
              type="button"
              onClick={() => {
                onSelectDoctor(doctor);
                setResults([]);
                setNameFilter("");
              }}
              className="w-full border-b px-4 py-3 text-left hover:bg-gray-100"
            >
              <div className="font-medium">{doctor.name}</div>
              <div className="text-xs text-gray-500">
                Exequatur: {doctor.exeq}
              </div>
            </button>
          ))}

          {results.length >= limit && (
            <button
              type="button"
              onClick={() => setLimit((prev) => prev + 20)}
              className="w-full border-t py-2 text-sm text-blue-600 hover:bg-gray-50"
            >
              Cargar más resultados
            </button>
          )}
        </div>
      )}

      {loading && <div className="text-xs text-gray-500">Buscando...</div>}
    </div>
  );
}
