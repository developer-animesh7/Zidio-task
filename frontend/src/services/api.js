import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getCurrentUser: () => api.get('/auth/me'),
};

// Resumes
export const resumeAPI = {
  create: (resumeData, userId) => api.post('/resumes/', { ...resumeData }, { params: { user_id: userId } }),
  getById: (resumeId) => api.get(`/resumes/${resumeId}`),
  getUserResumes: (userId) => api.get(`/resumes/user/${userId}`),
  update: (resumeId, resumeData) => api.put(`/resumes/${resumeId}`, resumeData),
  delete: (resumeId) => api.delete(`/resumes/${resumeId}`),
  generateSummary: (resumeId) => api.post(`/resumes/${resumeId}/generate-summary`),
};

// Projects
export const projectAPI = {
  create: (projectData, userId) => api.post('/data/projects', projectData, { params: { user_id: userId } }),
  getUserProjects: (userId) => api.get(`/data/projects/user/${userId}`),
  delete: (projectId) => api.delete(`/data/projects/${projectId}`),
};

// Courses
export const courseAPI = {
  create: (courseData, userId) => api.post('/data/courses', courseData, { params: { user_id: userId } }),
  getUserCourses: (userId) => api.get(`/data/courses/user/${userId}`),
  delete: (courseId) => api.delete(`/data/courses/${courseId}`),
};

// Achievements
export const achievementAPI = {
  create: (achievementData, userId) => api.post('/data/achievements', achievementData, { params: { user_id: userId } }),
  getUserAchievements: (userId) => api.get(`/data/achievements/user/${userId}`),
  delete: (achievementId) => api.delete(`/data/achievements/${achievementId}`),
};

// Skills
export const skillAPI = {
  create: (skillData, userId) => api.post('/data/skills', skillData, { params: { user_id: userId } }),
  getUserSkills: (userId) => api.get(`/data/skills/user/${userId}`),
  delete: (skillId) => api.delete(`/data/skills/${skillId}`),
};

export default api;
