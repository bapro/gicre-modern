import api from "@/lib/api";

export const usersService = {
  async create(data: any) {
    const response = await api.post("/users", data);

    return response.data;
  },

  async getById(id: string | number) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  async update(id: string | number, data: any) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  async getAll() {
    const response = await api.get("/users");
    return response.data;
  },
};
