// src/utils/axiosInstance.ts
import axios from 'axios';

// Tạo instance mặc định
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', // endpoint backend
  timeout: 10000, // 10s
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor cho request (gắn token nếu có)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor cho response (xử lý error, refresh token, …)
axiosInstance.interceptors.response.use(
  (response) => response.data, // chỉ lấy data, bỏ status/headers
  (error) => {
    if (error.response?.status === 401) {
      console.error('⚠️ Unauthorized, cần xử lý refresh token hoặc logout');
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
