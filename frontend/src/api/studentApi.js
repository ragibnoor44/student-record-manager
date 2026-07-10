import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Get all students with optional search/filter
export const getStudents = (params) => API.get("/students", { params });

// Get dashboard stats
export const getStats = () => API.get("/students/stats");

// Get single student
export const getStudent = (id) => API.get(`/students/${id}`);

// Create student
export const createStudent = (data) => API.post("/students", data);

// Update student
export const updateStudent = (id, data) => API.put(`/students/${id}`, data);

// Delete student
export const deleteStudent = (id) => API.delete(`/students/${id}`);
