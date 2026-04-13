import React, { createContext, useState, useContext } from 'react';

// 1. Khởi tạo Context
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 2. Khởi tạo State đồng bộ với localStorage
  // Dùng callback trong useState để chỉ đọc localStorage 1 lần khi load web (F5)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (error) {
        console.error("Dữ liệu người dùng bị lỗi, đang tự động dọn dẹp...");
        localStorage.removeItem('user'); 
        localStorage.removeItem('access_token'); 
        return null;
      }
    }
    return null;
  });

  // 3. Hàm Xử lý Đăng nhập
  const login = (userData, token) => {
    localStorage.setItem('access_token', token); // Lưu token cho Axios dùng
    localStorage.setItem('user', JSON.stringify(userData)); // Lưu thông tin hiển thị
    setUser(userData); // Cập nhật state toàn cục
  };

  // 4. Hàm Xử lý Đăng xuất
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setUser(null); // Xóa state
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 5. Custom Hook để các Component khác dễ dàng gọi ra dùng
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth phải được sử dụng bên trong AuthProvider");
  }
  return context;
};