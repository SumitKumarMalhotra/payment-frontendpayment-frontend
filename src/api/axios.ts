import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8081/api',
});

// 1. Request Interceptor: adds JWT to EVERY request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    // Using the optional chaining operator (?) removes the strict headers check
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config; 
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 2. Response Interceptor: Catches errors (like 401 Expiry) globally
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Axios guarantees that the error object passed to interceptors has a .response property
    if (error.response) {
      if (error.response.status === 401) {
        console.warn("JWT Token expired or unauthorized. Cleared storage and redirecting...");
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        window.location.href = '/login'; 
      }
    }
    return Promise.reject(error);
  }
);

export default api;