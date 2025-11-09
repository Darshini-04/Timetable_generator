import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Courses API
export const courseAPI = {
  getAll: () => api.get('/api/courses'),
  getById: (id) => api.get(`/api/courses/${id}`),
  create: (data) => api.post('/api/courses', data),
  update: (id, data) => api.put(`/api/courses/${id}`, data),
  delete: (id) => api.delete(`/api/courses/${id}`),
};

// Classes API
export const classAPI = {
  getAll: () => api.get('/api/classes'),
  getById: (id) => api.get(`/api/classes/${id}`),
  create: (data) => api.post('/api/classes', data),
  update: (id, data) => api.put(`/api/classes/${id}`, data),
  delete: (id) => api.delete(`/api/classes/${id}`),
};

// Classrooms API
export const classroomAPI = {
  getAll: () => api.get('/api/classrooms'),
  getById: (id) => api.get(`/api/classrooms/${id}`),
  getFree: (day, period) => api.get(`/api/classrooms/free/${day}/${period}`),
  create: (data) => api.post('/api/classrooms', data),
  update: (id, data) => api.put(`/api/classrooms/${id}`, data),
  delete: (id) => api.delete(`/api/classrooms/${id}`),
};

// Faculties API
export const facultyAPI = {
  getAll: () => api.get('/api/faculties'),
  getById: (id) => api.get(`/api/faculties/${id}`),
  create: (data) => api.post('/api/faculties', data),
  update: (id, data) => api.put(`/api/faculties/${id}`, data),
  delete: (id) => api.delete(`/api/faculties/${id}`),
};

// Lessons API
export const lessonAPI = {
  getAll: () => api.get('/api/lessons'),
  getById: (id) => api.get(`/api/lessons/${id}`),
  getByFaculty: (facultyId) => api.get(`/api/lessons/faculty/${facultyId}`),
  getByClass: (classId) => api.get(`/api/lessons/class/${classId}`),
  create: (data) => api.post('/api/lessons', data),
  update: (id, data) => api.put(`/api/lessons/${id}`, data),
  delete: (id) => api.delete(`/api/lessons/${id}`),
};

// Timetable API
export const timetableAPI = {
  getAll: () => api.get('/api/timetable'),
  getActive: () => api.get('/api/timetable/active'),
  getByClass: (classId) => api.get(`/api/timetable/class/${classId}`),
  getByFaculty: (facultyId) => api.get(`/api/timetable/faculty/${facultyId}`),
  getById: (id) => api.get(`/api/timetable/${id}`),
  create: (data) => api.post('/api/timetable', data),
  generate: (data) => api.post('/api/timetable/generate', data),
  verify: (id) => api.post(`/api/timetable/${id}/verify`),
  activate: (id) => api.put(`/api/timetable/${id}/activate`),
  update: (id, data) => api.put(`/api/timetable/${id}`, data),
  delete: (id) => api.delete(`/api/timetable/${id}`),
};

// Global Parameters API
export const globalParamsAPI = {
  get: () => api.get('/api/global-params'),
  update: (data) => api.put('/api/global-params', data),
};

export default api;
