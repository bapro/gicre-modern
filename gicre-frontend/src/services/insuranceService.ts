import api from "@/lib/api";

export const insuranceService = {
  async getAll() {
    const response = await api.get("/insurance-companies");

    return response.data;
  },
};
