import axios from 'axios';

const API_URL = 'http://localhost:3302/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0'
  }
});

// Add request interceptor to include auth token in all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const register = (userData) => api.post('/auth/register', userData);
export const login = (userData) => api.post('/auth/login', userData);
export const getUser = () => api.get('/auth/user');

// Style Preferences API
export const updateStylePreference = (styleData) => api.post('/style', styleData);
export const getStylePreference = () => api.get('/style');

// Recommendations API
export const getRecommendation = (query) => api.post('/recommendations', { 
  query, 
  timestamp: Date.now() // Add timestamp to prevent caching
});
export const getRecommendationHistory = () => api.get('/recommendations');
export const getRecommendationById = (id) => api.get(`/recommendations/${id}`);

export default api;
