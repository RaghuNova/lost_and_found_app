import axios from 'axios';
import { Platform } from 'react-native';

// Change this to your backend URL
// For web, use localhost
// For physical device/emulator, use your computer's IP address
const getBaseURL = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:5000/api';
  }
  // For mobile, use your computer's IP address (same as shown in Expo QR code)
  return 'http://192.168.0.198:5000/api';
};

const API_URL = getBaseURL();

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
