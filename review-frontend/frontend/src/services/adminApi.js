import API from "./api";

// 🚨 Admin API wrapper (no interceptors here)
const adminApi = {
  get: (url, config) =>
    API.get(`/api/admin${url}`, config),

  post: (url, data, config) =>
    API.post(`/api/admin${url}`, data, config),

  put: (url, data, config) =>
    API.put(`/api/admin${url}`, data, config),

  delete: (url, config) =>
    API.delete(`/api/admin${url}`, config),
};

export default adminApi;
