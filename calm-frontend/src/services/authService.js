import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const authService = {
  // Configure axios defaults
  init() {
    axios.defaults.baseURL = API_BASE_URL;
    
    // Add token to requests if available
    axios.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle token expiration
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  },

  async login(email, password) {
    const response = await axios.post('/auth/login', {
      email,
      password
    });
    return response;
  },

  async register(username, email, password) {
    const response = await axios.post('/auth/register', {
      username,
      email,
      password
    });
    return response;
  },

  async verifyToken() {
    const response = await axios.get('/auth/verify');
    return response.data.user;
  },

  async logout() {
    const response = await axios.post('/auth/logout');
    return response;
  },

  async forgotPassword(email) {
    const response = await axios.post('/auth/forgot-password', { email });
    return response;
  },

  async resetPassword(token, password) {
    const response = await axios.post('/auth/reset-password', {
      token,
      password
    });
    return response;
  }
};

// Initialize the service
authService.init();

export default authService;