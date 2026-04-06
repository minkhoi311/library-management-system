import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Thêm useLocation
import api from './../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation(); // Lấy vị trí URL hiện tại
  const { user, logout } = useAuth();
  const [categories, setCategories] = useState([]);

  // Kiểm tra xem có đang ở trang Admin không
  const isAdminPath = location.pathname.startsWith('/admin');

  useEffect(() => {
    // Chỉ tải danh mục nếu không phải ở trang Admin (tiết kiệm tài nguyên)
    if (!isAdminPath) {
      api.get('api/categories/')
        .then(response => {
          setCategories(response.data.results || response.data);
        })
        .catch(error => console.error("Lỗi tải danh mục:", error));
    }
  }, [isAdminPath]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Logo - Nếu là Admin thì trỏ về /admin, ngược lại trỏ về / */}
        <Link className="navbar-brand fw-bold text-primary d-flex align-items-center" to={isAdminPath ? "/admin" : "/"}>
          <span className="fs-3 me-2">📚</span>
          {isAdminPath ? "ADMIN PAGE" : "THƯ VIỆN XYZ"}
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mynavbar">
          <ul className="navbar-nav me-auto gap-lg-4 ms-lg-4 mb-2 mb-lg-0">
            {/* --- MENU THAY ĐỔI DỰA TRÊN ĐƯỜNG DẪN --- */}
            {isAdminPath ? (
              // MENU CHO ADMIN
              <>
                <li className="nav-item"><Link className="nav-link fw-bold" to="/admin">Quản lý danh mục</Link></li>
                <li className="nav-item"><Link className="nav-link fw-bold" to="/admin/borrow-rules">Quy định mượn</Link></li>
                <li className="nav-item"><Link className="nav-link fw-bold" to="/reports">Thống kê</Link></li>
              </>
            ) : (
              // MENU CHO NGƯỜI DÙNG (HOME)
              <>
                <li className="nav-item"><Link className="nav-link fw-bold text-dark" to="/">Trang chủ</Link></li>
                <li className="nav-item"><Link className="nav-link fw-bold" to="/search">Tra cứu sách</Link></li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle fw-bold" href="#" role="button" data-bs-toggle="dropdown">Danh mục</a>
                  <ul className="dropdown-menu border-0 shadow-sm">
                    {categories.map(cat => (
                      <li key={cat.id}><Link className="dropdown-item" to={`/category/${cat.id}`}>{cat.name}</Link></li>
                    ))}
                  </ul>
                </li>
                <li className="nav-item"><Link className="nav-link fw-bold" to="/about">Về chúng tôi</Link></li>
              </>
            )}
          </ul>

          {/* Khu vực User (Giữ nguyên vì Admin hay User đều cần Profile/Logout) */}
          {user ? (
            <div className="d-flex align-items-center gap-3">
              <Link
                to={user.role === "ADMIN" ? "/admin" : user.role === "LIBRARIAN" ? "/librarian" : "/dashboard"}
                className="d-flex align-items-center text-decoration-none text-dark bg-light border rounded-pill p-1 pe-3 shadow-sm hover-bg-gray"
              >
                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2 fw-bold text-uppercase" style={{ width: "32px", height: "32px" }}>
                  {user.username.charAt(0)}
                </div>
                <span className="fw-bold small">Chào, {user.name || user.username}!</span>
              </Link>
              <button className="btn btn-outline-danger btn-sm fw-bold rounded-pill px-3" onClick={handleLogout}>Đăng xuất</button>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-3">
              <Link to="/login" className="text-dark fw-bold text-decoration-none">Đăng nhập</Link>
              <Link to="/register" className="btn btn-primary fw-bold rounded-pill px-4">Đăng ký</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}