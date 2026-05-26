import api from "@/lib/api";

export const patientService = {
  async searchByCedula(cedula: string) {
    const response = await api.get(`/patients/search/cedula/${cedula}`);
    return response.data;
  },

  async update(id: number | string, data: any) {
    const response = await api.put(`/patients/${id}`, data);

    return response.data;
  },
};
