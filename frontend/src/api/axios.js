import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/', // Thay bằng URL Django nếu khác
});

// Thêm một "Interceptor" để chặn mọi request trước khi nó được gửi đi
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');

    if (token) {
      config.headers['Authorization'] = `Token ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
// Xử lý khi Token hết hạn (Lỗi 401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("Phiên đăng nhập hết hạn!");
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login'; // Chuyển hướng về trang login
    }
    return Promise.reject(error);
  }
);
export default api;