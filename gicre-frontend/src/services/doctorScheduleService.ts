import api from "@/lib/api";

export const doctorScheduleService = {
  async create(data: {
    doctor_id: number | string;
    center_id: number | string;
    days_of_week: string[];
    start_date: string;
    end_date: string;
    start_time: string;
    end_time: string;
  }) {
    const response = await api.post("/doctor-schedules", data);
    return response.data;
  },

  async getByDoctorAndCenter(
    doctorId: number | string,
    centerId: number | string,
  ) {
    const response = await api.get(
      `/doctor-schedules/doctor/${doctorId}/center/${centerId}`,
    );

    return response.data;
  },

  async update(id: number | string, data: any) {
    const response = await api.put(`/doctor-schedules/${id}`, data);

    return response.data;
  },
};
