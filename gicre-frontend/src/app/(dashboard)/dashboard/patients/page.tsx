"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronsUpDown,
  Database,
  FileText,
  IdCard,
  Loader2,
  Search,
  UserRound,
} from "lucide-react";

import api from "@/lib/api";
import { patientService } from "@/services/patientService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

import { toast } from "sonner";
import { PatientAppointmentsSection } from "@/components/patients/patient-appointments-section";
const menuItems = [
  { key: "personal", label: "Datos Personales" },
  { key: "optional", label: "Datos Opcionales" },
  { key: "files", label: "Archivos" },
  { key: "family", label: "Ficha Familiar" },
  { key: "appointments", label: "Gestión de Citas" },
  { key: "invoice", label: "Factura Ambulatoria" },
  { key: "budget", label: "Crear Presupuesto" },
  { key: "indications", label: "Indicaciones" },
  { key: "emergency", label: "Emergencia" },
  { key: "hospitalization", label: "Hospitalización" },
  { key: "clinical", label: "Historia Clínica" },
  { key: "followup", label: "Seguimiento" },
  { key: "report", label: "Reporte General" },
  { key: "order", label: "Orden Médica" },
  { key: "surgery", label: "Descripción Quirúrgica" },
];

export default function PatientSearchPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [cedula, setCedula] = useState("");
  const [nec, setNec] = useState("");
  const [names, setNames] = useState("");
  const [lastName1, setLastName1] = useState("");
  const [lastName2, setLastName2] = useState("");
  const [searchSource, setSearchSource] = useState<"gicre" | "padron">("gicre");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [patient, setPatient] = useState<any>(null);
  const [source, setSource] = useState("");

  const [activeSection, setActiveSection] = useState("personal");
  const [editMode, setEditMode] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const [insurances, setInsurances] = useState<any[]>([]);
  const [insurancePlans, setInsurancePlans] = useState<any[]>([]);
  const [insuranceOpen, setInsuranceOpen] = useState(false);

  const [formData, setFormData] = useState<any>({
    first_name: "",
    last_name: "",
    nickname: "",
    cedula: "",
    birth_date: "",
    phone: "",
    email: "",
    sex: "",
    marital_status: "",
    nationality: "",
    address: "",
    insurance_company_id: null,
    insurance_plan_id: null,
    insurance_affiliation_number: "",
    affiliation_type: "titular",
    emergency_contact_name: "",
    emergency_contact_alias: "",
    emergency_contact_cellphone: "",
    emergency_contact_phone_1: "",
    emergency_contact_phone_2: "",
  });

  useEffect(() => {
    async function loadCurrentUser() {
      try {
        const response = await api.get("/me");
        setCurrentUser(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    loadCurrentUser();
  }, []);

  useEffect(() => {
    async function loadData() {
      const insurancesResponse = await api.get("/insurance-companies");
      setInsurances(insurancesResponse.data);

      const plansResponse = await api.get("/insurance-plans");
      setInsurancePlans(plansResponse.data);
    }

    loadData();
  }, []);

  useEffect(() => {
    if (!patient) return;

    const basicPlan = insurancePlans.find(
      (plan) => plan.name?.toLowerCase() === "basico",
    );

    setFormData({
      first_name: patient.first_name || "",
      last_name: patient.last_name || "",
      nickname: patient.nickname || "",
      cedula: patient.cedula || "",
      birth_date: patient.birth_date ? patient.birth_date.slice(0, 10) : "",
      phone: patient.phone || "",
      email: patient.email || "",
      sex: patient.sex || "",
      marital_status: patient.marital_status || "",
      nationality: patient.nationality || "",
      address: patient.address || "",
      insurance_company_id: patient.insurance_company_id || "privado",
      insurance_plan_id: patient.insurance_plan_id || basicPlan?.id || null,
      insurance_affiliation_number: patient.insurance_affiliation_number || "",
      affiliation_type: patient.affiliation_type || "titular",
      emergency_contact_name: patient.emergency_contact_name || "",
      emergency_contact_alias: patient.emergency_contact_alias || "",
      emergency_contact_cellphone: patient.emergency_contact_cellphone || "",
      emergency_contact_phone_1: patient.emergency_contact_phone_1 || "",
      emergency_contact_phone_2: patient.emergency_contact_phone_2 || "",
    });
  }, [patient, insurancePlans]);

  const selectedInsurance = useMemo(() => {
    if (formData.insurance_company_id === "privado") {
      return { id: "privado", name: "PRIVADO" };
    }

    return insurances.find(
      (insurance) =>
        String(insurance.id) === String(formData.insurance_company_id),
    );
  }, [formData.insurance_company_id, insurances]);

  const isPrivate = selectedInsurance?.name === "PRIVADO";
  const isSenasa = selectedInsurance?.name?.toUpperCase().includes("SENASA");

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  const searchByCedula = async () => {
    if (!cedula.trim()) return;

    try {
      setLoading(true);
      setPatient(null);

      const data = await patientService.searchByCedula(cedula);
      setPatient(data.patient);
      setSource(data.source);
      setActiveSection("personal");
      setEditMode(false);
    } catch (error) {
      setPatient(null);
      alert("Paciente no encontrado");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!patient?.id) return;

    try {
      setSaving(true);

      const payload = {
        ...formData,
        insurance_company_id:
          formData.insurance_company_id === "privado"
            ? null
            : Number(formData.insurance_company_id),
        insurance_plan_id: isPrivate ? null : formData.insurance_plan_id,
        insurance_affiliation_number: isPrivate
          ? null
          : formData.insurance_affiliation_number,
        affiliation_type: isPrivate ? null : formData.affiliation_type,
      };

      const response = await patientService.update(patient.id, payload);

      setPatient(response.data);
      setEditMode(false);
      toast.success("Paciente actualizado correctamente", {
        description: `${formData.first_name} ${formData.last_name}`,
      });
    } catch (error) {
      console.error(error);
      toast.error("Error al actualizar paciente");
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    setEditMode(false);

    if (!patient) return;

    setFormData((prev: any) => ({
      ...prev,
      first_name: patient.first_name || "",
      last_name: patient.last_name || "",
      nickname: patient.nickname || "",
      cedula: patient.cedula || "",
      birth_date: patient.birth_date ? patient.birth_date.slice(0, 10) : "",
      phone: patient.phone || "",
      email: patient.email || "",
      sex: patient.sex || "",
      marital_status: patient.marital_status || "",
      nationality: patient.nationality || "",
      address: patient.address || "",
      insurance_company_id: patient.insurance_company_id || "privado",
      insurance_plan_id: patient.insurance_plan_id || prev.insurance_plan_id,
      insurance_affiliation_number: patient.insurance_affiliation_number || "",
      affiliation_type: patient.affiliation_type || "titular",
      emergency_contact_name: patient.emergency_contact_name || "",
      emergency_contact_alias: patient.emergency_contact_alias || "",
      emergency_contact_cellphone: patient.emergency_contact_cellphone || "",
      emergency_contact_phone_1: patient.emergency_contact_phone_1 || "",
      emergency_contact_phone_2: patient.emergency_contact_phone_2 || "",
    }));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border bg-gradient-to-r from-blue-50 via-white to-yellow-50 p-6 shadow-sm">
        <h1 className="text-4xl font-bold text-primary">Buscar paciente</h1>
        <p className="mt-2 text-muted-foreground">
          Consulta pacientes registrados en GICRE o en el padrón por cédula.
        </p>
      </section>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3 border-b pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
            <Search className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary">
              Módulo de búsqueda
            </h2>
            <p className="text-sm text-muted-foreground">
              Selecciona el método de búsqueda del paciente.
            </p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <div className="space-y-5 rounded-2xl border bg-slate-50 p-5">
            <SearchBox
              title="Buscar por cédula"
              icon={IdCard}
              value={cedula}
              onChange={setCedula}
              placeholder="00000000000"
              onSearch={searchByCedula}
              loading={loading}
            />

            <SearchBox
              title="Buscar por NEC"
              icon={FileText}
              value={nec}
              onChange={setNec}
              placeholder="NEC"
              onSearch={() => {}}
            />
          </div>

          <div className="rounded-2xl border bg-slate-50 p-5">
            <div className="mb-4 flex items-center gap-3">
              <UserRound className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-primary">
                Buscar por nombres
              </h3>
            </div>

            <p className="mb-3 text-sm text-muted-foreground">
              Seleccione dónde buscar:
            </p>

            <div className="mb-5 flex gap-6">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  checked={searchSource === "gicre"}
                  onChange={() => setSearchSource("gicre")}
                />
                <span>GICRE</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  checked={searchSource === "padron"}
                  onChange={() => setSearchSource("padron")}
                />
                <span>PADRÓN</span>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <FloatingInput
                label="Nombres"
                value={names}
                onChange={setNames}
              />
              <FloatingInput
                label="Apellido 1"
                value={lastName1}
                onChange={setLastName1}
              />

              <div className="flex overflow-hidden rounded-xl border bg-white shadow-sm">
                <FloatingInput
                  label="Apellido 2"
                  value={lastName2}
                  onChange={setLastName2}
                  noBorder
                />

                <Button className="h-14 rounded-none px-5">
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {patient && (
        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b pb-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-green-600">
                <Database className="h-4 w-4" />
                Encontrado en: {source === "patients" ? "GICRE" : "PADRÓN"}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-primary">
                {patient.first_name} {patient.last_name}
              </h2>

              <p className="text-sm text-muted-foreground">
                Cédula/Pasaporte: {patient.cedula || "No registrado"} | NEC:{" "}
                {patient.nec || "No registrado"}
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
            <aside className="overflow-hidden rounded-2xl border bg-gradient-to-b from-blue-50 to-green-50 p-3">
              <div className="mb-3 flex h-64 items-center justify-center overflow-hidden rounded-xl bg-white">
                {patient.photo ? (
                  <img
                    src={patient.photo}
                    alt={patient.first_name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound className="h-32 w-32 text-blue-300" />
                )}
              </div>

              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.key);
                      setEditMode(false);
                    }}
                    className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                      activeSection === item.key
                        ? "bg-primary text-white shadow-sm"
                        : "text-primary hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </aside>

            <div className="rounded-2xl border bg-white p-5">
              {(activeSection === "personal" ||
                activeSection === "optional") && (
                <div className="mb-5 flex items-center justify-between border-b pb-4">
                  <h3 className="text-3xl font-bold text-primary">
                    {activeSection === "personal"
                      ? "Datos personales"
                      : "Datos opcionales"}
                  </h3>

                  <div className="flex gap-2">
                    {editMode ? (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={cancelEdit}
                        >
                          Cancelar
                        </Button>

                        <Button
                          type="button"
                          onClick={handleSave}
                          disabled={saving}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {saving ? "Guardando..." : "Guardar"}
                        </Button>
                      </>
                    ) : (
                      <Button type="button" onClick={() => setEditMode(true)}>
                        Editar
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {activeSection === "personal" && (
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <InputView
                      label="Nombres"
                      value={formData.first_name}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("first_name", value)
                      }
                    />

                    <InputView
                      label="Apellidos"
                      value={formData.last_name}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("last_name", value)
                      }
                    />

                    <InputView
                      label="Cédula/Pasaporte"
                      value={formData.cedula}
                      editable={editMode}
                      onChange={(value: string) => updateField("cedula", value)}
                    />

                    <InputView
                      label="Fecha nacimiento"
                      value={formData.birth_date}
                      editable={editMode}
                      type="date"
                      onChange={(value: string) =>
                        updateField("birth_date", value)
                      }
                    />

                    <InputView
                      label="Sexo"
                      value={formData.sex}
                      editable={editMode}
                      onChange={(value: string) => updateField("sex", value)}
                    />

                    <InputView
                      label="Nacionalidad"
                      value={formData.nationality}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("nationality", value)
                      }
                    />

                    <InputView
                      label="Teléfono celular"
                      value={formData.phone}
                      editable={editMode}
                      onChange={(value: string) => updateField("phone", value)}
                    />
                  </div>

                  <div className="space-y-4 rounded-2xl border bg-slate-50 p-5">
                    <label className="text-sm font-semibold text-primary">
                      Seguro médico <span className="text-red-500">*</span>
                    </label>

                    <Popover
                      open={insuranceOpen}
                      onOpenChange={setInsuranceOpen}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!editMode}
                          role="combobox"
                          className="h-14 w-full justify-between rounded-xl bg-white"
                        >
                          {selectedInsurance?.name ||
                            "Seleccionar seguro médico"}
                          <ChevronsUpDown className="h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent className="w-[420px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Buscar seguro..." />
                          <CommandList>
                            <CommandEmpty>
                              No se encontraron seguros
                            </CommandEmpty>

                            <CommandGroup>
                              <CommandItem
                                value="PRIVADO"
                                onSelect={() => {
                                  updateField(
                                    "insurance_company_id",
                                    "privado",
                                  );
                                  setInsuranceOpen(false);
                                }}
                              >
                                <Check
                                  className={`mr-2 h-4 w-4 ${
                                    formData.insurance_company_id === "privado"
                                      ? "opacity-100"
                                      : "opacity-0"
                                  }`}
                                />
                                PRIVADO
                              </CommandItem>

                              {insurances.map((insurance) => (
                                <CommandItem
                                  key={insurance.id}
                                  value={insurance.name}
                                  onSelect={() => {
                                    updateField(
                                      "insurance_company_id",
                                      insurance.id,
                                    );
                                    setInsuranceOpen(false);
                                  }}
                                >
                                  <Check
                                    className={`mr-2 h-4 w-4 ${
                                      String(formData.insurance_company_id) ===
                                      String(insurance.id)
                                        ? "opacity-100"
                                        : "opacity-0"
                                    }`}
                                  />

                                  {insurance.name}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>

                    {!isPrivate && (
                      <div className="rounded-2xl border bg-white p-5">
                        <div className="mb-5 flex items-end gap-3">
                          <div className="w-[180px]">
                            <label className="mb-2 block text-sm font-semibold text-primary">
                              NSS
                            </label>

                            <Input
                              value={
                                formData.insurance_affiliation_number || ""
                              }
                              onChange={(e) =>
                                updateField(
                                  "insurance_affiliation_number",
                                  e.target.value,
                                )
                              }
                              placeholder="NSS"
                              disabled={!editMode}
                              className="h-12 rounded-xl bg-white"
                            />
                          </div>

                          {isSenasa && (
                            <Button type="button" className="rounded-xl">
                              Consultar afiliado
                            </Button>
                          )}
                        </div>

                        <div className="grid gap-8 md:grid-cols-2">
                          <div>
                            <p className="mb-3 text-sm font-semibold text-primary">
                              Tipo de afiliado
                            </p>

                            <div className="space-y-3">
                              <label className="flex items-center gap-3">
                                <input
                                  type="radio"
                                  name="affiliate_type"
                                  value="titular"
                                  checked={
                                    formData.affiliation_type === "titular"
                                  }
                                  onChange={() =>
                                    updateField("affiliation_type", "titular")
                                  }
                                  disabled={!editMode}
                                  className="h-5 w-5 accent-blue-700"
                                />
                                <span>Titular</span>
                              </label>

                              <label className="flex items-center gap-3">
                                <input
                                  type="radio"
                                  name="affiliate_type"
                                  value="dependent"
                                  checked={
                                    formData.affiliation_type === "dependent"
                                  }
                                  onChange={() =>
                                    updateField("affiliation_type", "dependent")
                                  }
                                  disabled={!editMode}
                                  className="h-5 w-5 accent-blue-700"
                                />
                                <span>Dependiente</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <p className="mb-3 text-sm font-semibold text-primary">
                              Plan
                            </p>

                            <div className="space-y-3">
                              {insurancePlans.map((plan) => (
                                <label
                                  key={plan.id}
                                  className="flex items-center gap-3"
                                >
                                  <input
                                    type="radio"
                                    name="insurance_plan"
                                    value={plan.id}
                                    checked={
                                      Number(formData.insurance_plan_id) ===
                                      Number(plan.id)
                                    }
                                    onChange={() =>
                                      updateField("insurance_plan_id", plan.id)
                                    }
                                    disabled={!editMode}
                                    className="h-5 w-5 accent-blue-700"
                                  />
                                  <span>{plan.name}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeSection === "optional" && (
                <div className="space-y-8">
                  <div className="grid gap-4 md:grid-cols-2">
                    <InputView
                      label="Apodo"
                      value={formData.nickname}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("nickname", value)
                      }
                    />

                    <InputView
                      label="Estado civil"
                      value={formData.marital_status}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("marital_status", value)
                      }
                    />

                    <InputView
                      label="Dirección"
                      value={formData.address}
                      editable={editMode}
                      onChange={(value: string) =>
                        updateField("address", value)
                      }
                    />

                    <InputView
                      label="Correo electrónico"
                      value={formData.email}
                      editable={editMode}
                      onChange={(value: string) => updateField("email", value)}
                    />
                  </div>

                  <div>
                    <h3 className="mb-4 text-2xl font-bold text-primary">
                      Contactos de emergencia
                    </h3>

                    <div className="grid gap-4 md:grid-cols-2">
                      <InputView
                        label="Nombre"
                        value={formData.emergency_contact_name}
                        editable={editMode}
                        onChange={(value: string) =>
                          updateField("emergency_contact_name", value)
                        }
                      />

                      <InputView
                        label="Parentesco"
                        value={formData.emergency_contact_alias}
                        editable={editMode}
                        onChange={(value: string) =>
                          updateField("emergency_contact_alias", value)
                        }
                      />

                      <InputView
                        label="Celular"
                        value={formData.emergency_contact_cellphone}
                        editable={editMode}
                        onChange={(value: string) =>
                          updateField("emergency_contact_cellphone", value)
                        }
                      />

                      <InputView
                        label="Teléfono 1"
                        value={formData.emergency_contact_phone_1}
                        editable={editMode}
                        onChange={(value: string) =>
                          updateField("emergency_contact_phone_1", value)
                        }
                      />

                      <InputView
                        label="Teléfono 2"
                        value={formData.emergency_contact_phone_2}
                        editable={editMode}
                        onChange={(value: string) =>
                          updateField("emergency_contact_phone_2", value)
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "files" && (
                <div>
                  <h3 className="mb-5 text-3xl font-bold text-primary">
                    Archivos
                  </h3>

                  <div className="rounded-2xl border bg-slate-50 p-5">
                    <label className="mb-2 block text-sm font-semibold text-primary">
                      Subir archivo(s)
                    </label>

                    <input
                      type="file"
                      multiple
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setSelectedFiles(files);
                      }}
                      className="w-full rounded-xl border bg-white p-3"
                    />

                    <p className="mt-2 text-sm text-muted-foreground">
                      Puede seleccionar una o múltiples imágenes/documentos.
                    </p>
                  </div>

                  {selectedFiles.length > 0 && (
                    <div className="mt-6 rounded-2xl border bg-white p-4">
                      <h4 className="mb-4 text-lg font-bold text-primary">
                        Archivos seleccionados
                      </h4>

                      <div className="grid gap-4 md:grid-cols-3">
                        {selectedFiles.map((file, index) => (
                          <div
                            key={index}
                            className="rounded-xl border bg-slate-50 p-3"
                          >
                            {file.type.startsWith("image/") ? (
                              <img
                                src={URL.createObjectURL(file)}
                                alt={file.name}
                                className="mb-3 h-40 w-full rounded-lg object-cover"
                              />
                            ) : (
                              <div className="mb-3 flex h-40 items-center justify-center rounded-lg bg-white text-primary">
                                Archivo
                              </div>
                            )}

                            <p className="truncate text-sm font-semibold">
                              {file.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeSection === "appointments" && (
                <PatientAppointmentsSection
                  patient={patient}
                  doctorId={currentUser.id}
                  currentUser={currentUser}
                />
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function SearchBox({
  title,
  icon: Icon,
  value,
  onChange,
  placeholder,
  onSearch,
  loading,
}: any) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
        <Icon className="h-4 w-4" />
        {title}
      </label>

      <div className="flex overflow-hidden rounded-xl border bg-white shadow-sm">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-12 flex-1 px-4 outline-none"
        />

        <Button
          type="button"
          onClick={onSearch}
          disabled={loading}
          className="h-12 rounded-none px-5"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </Button>
      </div>
    </div>
  );
}

function FloatingInput({ label, value, onChange, noBorder = false }: any) {
  return (
    <div className={`relative ${noBorder ? "flex-1" : ""}`}>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        className={`h-14 w-full rounded-xl bg-white px-4 pt-5 outline-none ${
          noBorder ? "border-0" : "border shadow-sm"
        }`}
      />

      <label className="pointer-events-none absolute left-3 top-1.5 rounded-md bg-white px-1.5 text-xs font-medium text-primary shadow-sm ring-1 ring-slate-200">
        {label}
      </label>
    </div>
  );
}

function InputView({
  label,
  value,
  editable,
  onChange,
  type = "text",
}: {
  label: string;
  value?: any;
  editable: boolean;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-primary">
        {label}
      </label>

      <input
        type={type}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={!editable}
        className={`h-12 w-full rounded-xl border px-4 outline-none ${
          editable
            ? "bg-white focus:ring-2 focus:ring-primary/20"
            : "bg-slate-100 text-slate-700"
        }`}
      />
    </div>
  );
}
