import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const api = axios.create({
  baseURL: API_URL,
});

// Auth endpoints
export const registerUser = (data) => api.post("/api/auth/register", data);
export const loginUser = (data) => api.post("/api/auth/login", data);

// Sweet endpoints
export const getSweets = () => api.get("/api/sweets/");
export const addSweet = (data) => api.post("/api/sweets/", data);
