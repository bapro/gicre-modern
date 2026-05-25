import api from "@/lib/api";

export const medicalCentersService = {
  async getAll() {
    const response = await api.get("/centers");

    return response.data;
  },

  async getById(id: number) {
    const response = await api.get(`/centers/${id}`);

    return response.data;
  },
};
