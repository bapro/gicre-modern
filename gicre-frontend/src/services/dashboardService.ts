import api from "@/lib/api";

export interface DashboardStats {
  totalPatients: number;
  newPatients: number;
  visits: number;
  urgentRequests: number;
}

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    // 🔥 plus tard: remplace par vraie API Laravel
    const res = await api.get("/dashboard/stats");
    return res.data;
  },

  // fallback mock si backend pas encore prêt
  async getMockStats(): Promise<DashboardStats> {
    return {
      totalPatients: 128,
      newPatients: 12,
      visits: 34,
      urgentRequests: 5,
    };
  },
};
