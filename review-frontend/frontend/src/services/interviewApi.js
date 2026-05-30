import API from "./api";

// USER
export const getMyInterviews = () =>
  API.get("/api/interviews/my");

export const getMyStats = () =>
  API.get("/api/interviews/my/stats");

// ADMIN
export const createInterview = (data) =>
  API.post("/api/admin/interviews", data);

export const updateInterview = (id, data) =>
  API.put(`/api/interviews/${id}`, data);

export const deleteInterview = (id) =>
  API.delete(`/api/interviews/${id}`);
