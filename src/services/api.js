import axios from 'axios';

// Base URL for the Spring Boot backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor for authentication if needed
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API functions
export const getRestaurants = () => api.get('/restaurants');

export const getRestaurantById = (id) => api.get(`/restaurants/${id}`);

export const getMenuByRestaurantId = (id) => api.get(`/restaurants/${id}/menu`);

export const login = (credentials) => api.post('/auth/login', credentials);

export const register = (userData) => api.post('/auth/register', userData);

export const placeOrder = (orderData) => api.post('/orders', orderData);

export const getPopularFoods = () => api.get('/foods/popular');

export default api;