import axios from "axios";

const api = axios.create({
  baseURL: "/api", // This expects a proxy in vite.config.ts or full URL
  withCredentials: true,
});

export default api;
