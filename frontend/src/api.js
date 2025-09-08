import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const AuthAPI = {
    register: (payload) => api.post("/auth/register", payload),
    login: (payload) => api.post("/auth/login", payload),
    forgotPassword: (payload) => api.post("/auth/forgot-password", payload),
};

export const ProductAPI = {
    list: (params) => api.get("/products", { params }),
    create: (payload) => api.post("/products", payload),
};

export default api;
