import api from "@/lib/api";

export const specialtiesService = {
  async getAll() {
    const response = await api.get("/specialties");

    return response.data;
  },
};
