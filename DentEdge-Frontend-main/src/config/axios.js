import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },
});

// ✅ REQUEST INTERCEPTOR
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    console.log("===== AXIOS REQUEST =====");
    console.log("URL:", config.url);
    console.log("Token:", token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR
client.interceptors.response.use(
  (response) => {
    console.log("===== AXIOS RESPONSE =====");
    console.log("URL:", response.config.url);
    console.log("Data:", response.data);

    return response.data;
  },
  (error) => {
    console.error("===== AXIOS ERROR =====");
    console.error("URL:", error.config?.url);
    console.error("Status:", error.response?.status);
    console.error("Data:", error.response?.data);

    const status = error.response?.status;

    if (status === 401) {
      console.warn("❌ 401 detected → clearing tokens");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      // ❌ DO NOT REDIRECT HERE
      // window.location.href = "/login";  ← REMOVE THIS
    }

    return Promise.reject(error);
  }
);

export const api = {
  get: (url, params = {}) => client.get(url, { params }),
  post: (url, body = {}) => client.post(url, body),
  put: (url, body = {}) => client.put(url, body),
  patch: (url, body = {}) => client.patch(url, body),
  delete: (url) => client.delete(url),
 upload: (url, formData) => client.post(url, formData)
};

export default client;
