import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // THÊM PHẦN NÀY ĐỂ CẤU HÌNH VITEST
  test: {
    globals: true, // Cho phép dùng describe, it, expect mà không cần import
    environment: 'jsdom', // Bắt buộc để test React component
    setupFiles: './src/setupTests.js', // File chạy trước khi test bắt đầu
    css: false, // Tắt xử lý CSS để test chạy nhanh hơn
  },
});