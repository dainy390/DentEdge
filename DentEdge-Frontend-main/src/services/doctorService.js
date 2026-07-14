import { api } from "../config/axios";

export const getDoctorDashboard = () => api.get("/doctor/dashboard");

export const getDoctorAppointments = (status) =>
  api.get("/doctor/appointments", status && status !== "all" ? { status } : {});

export const getDoctorPatients = () => api.get("/doctor/patients");

export const getDoctorSchedule = () => api.get("/doctor/schedule");

export const toggleScheduleDay = (day) => api.patch(`/doctor/schedule/${day}`);

export const getDoctorPricing = () => api.get("/doctor/pricing");
