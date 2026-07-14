import { api } from "../config/axios";

export const loginUser = async (formData) => {
  try {
    const data = await api.post("/login", formData);
    return data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};