import axios from "axios";

const BASE_URL = "http://localhost:8080";

// Shared axios instance — credentials are set after login
const api = axios.create({
  baseURL: BASE_URL,
});

export function setCredentials(username, password) {
  api.defaults.auth = { username, password };
}

export function clearCredentials() {
  delete api.defaults.auth;
}

export default api;

// API helpers
export const fetchStudents    = () => api.get("/api/students").then(r => r.data);
export const fetchCourses     = () => api.get("/api/courses").then(r => r.data);
export const fetchTutors      = () => api.get("/api/tutors").then(r => r.data);
export const fetchEnrollments = () => api.get("/api/enrollments").then(r => r.data);
export const fetchResults     = () => api.get("/api/results").then(r => r.data);
export const fetchAllocations = () => api.get("/api/allocations").then(r => r.data);