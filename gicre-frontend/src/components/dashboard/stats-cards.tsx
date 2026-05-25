"use client";

import { useEffect, useState } from "react";
import { dashboardService, DashboardStats } from "@/services/dashboardService";

export function StatsCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        // essaie API réel, sinon fallback mock
        let data;

        try {
          data = await dashboardService.getStats();
        } catch {
          data = await dashboardService.getMockStats();
        }

        setStats(data);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-gray-100 animate-pulse rounded-xl" />
        ))}
      </div>
    );
  }

  const cards = [
    {
      label: "Total de pacientes",
      value: stats?.totalPatients,
      color: "text-blue-600",
    },
    {
      label: "Nuevos pacientes",
      value: stats?.newPatients,
      color: "text-green-600",
    },
    {
      label: "Visitas",
      value: stats?.visits,
      color: "text-purple-600",
    },
    {
      label: "Urgencias",
      value: stats?.urgentRequests,
      color: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white rounded-xl border p-4 shadow-sm">
          <p className="text-sm text-gray-500">{c.label}</p>
          <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
        </div>
      ))}
    </div>
  );
}
