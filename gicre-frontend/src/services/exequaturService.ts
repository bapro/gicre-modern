import api from "@/lib/api";

export const exequaturService = {
  async search(query: string, limit = 20) {
    const response = await api.get("/exequaturs/search", {
      params: { query, limit },
    });

    return response.data.data; // ✅ IMPORTANT
  },
};
