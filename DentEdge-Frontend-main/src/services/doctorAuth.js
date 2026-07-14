import { api } from "../config/axios";

export const loginDoctorApi = async ({ doctorId, password }) => {
  try {
    const data = await api.post("/doctor/login", { doctorId, password });
    return data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Doctor login failed");
  }
};
