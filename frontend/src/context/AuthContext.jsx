import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Khởi tạo state: Kiểm tra xem trong localStorage đã có user chưa (chống mất session khi F5)
   const [user, setUser] = useState(() => {
//     // mock dữ liệu test
//     return {
//       username: "chi_tester",
//       name: "Ngọc Chi",
//       role: "READER",
//       student_id: "21520000",
//       avatar: null
//     };

  //Tạm thời comment logic cũ để test dashboard
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          try {
            return JSON.parse(savedUser);
          } catch (error) {
            console.error("Dữ liệu người dùng lỗi, đang tự động dọn dẹp...");
            localStorage.removeItem('user');
            return null;
          }
        }
        return null;
    });

  // Hàm gọi khi đăng nhập thành công
  const login = (userData, token) => {
    localStorage.setItem('access_token', token); // Lưu token cho axios
    localStorage.setItem('user', JSON.stringify(userData)); // Lưu thông tin user (kèm role)
    setUser(userData); // Cập nhật state toàn cục
  };

  // Hàm gọi khi đăng xuất
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);