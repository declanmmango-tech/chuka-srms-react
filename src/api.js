import axios from "axios";

// Base URL of your Spring Boot REST API
const BASE_URL = "http://localhost:8080";

// axios client that includes Basic auth credentials on every request
const api = axios.create({
  baseURL: BASE_URL,
  auth: {
    username: "admin",
    password: "admin123",
  },
});

export default api;

// Convenience API functions
export const fetchStudents  = () => api.get("/api/students").then(r => r.data);
export const fetchCourses   = () => api.get("/api/courses").then(r => r.data);
export const fetchTutors    = () => api.get("/api/tutors").then(r => r.data);
export const fetchEnrollments = () => api.get("/api/enrollments").then(r => r.data);
export const fetchResults   = () => api.get("/api/results").then(r => r.data);
export const fetchAllocations = () => api.get("/api/allocations").then(r => r.data);