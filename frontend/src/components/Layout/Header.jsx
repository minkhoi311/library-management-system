import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from './../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  
  // State quản lý danh mục lấy từ API
  const [categories, setCategories] = useState([]);

  // Lấy user và hàm logout từ AuthContext
  const { user, logout } = useAuth();

  // Gọi API lấy danh mục khi Header được tải
  useEffect(() => {
    api.get('api/categories/')
      .then(response => {
        if (response.data.results) {
          setCategories(response.data.results);
        } else {
          setCategories(response.data);
        }
      })
      .catch(error => console.error("Lỗi tải danh mục trên Header:", error));
  }, []);

  const handleLogout = () => {
    logout(); // Gọi hàm logout của Context
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold text-primary d-flex align-items-center" to="/">
          <span className="fs-3 me-2">📚</span> THƯ VIỆN XYZ
        </Link>

        {/* Nút Toggle cho Mobile */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="mynavbar">
          <ul className="navbar-nav me-auto gap-lg-4 ms-lg-4 mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link fw-bold text-dark" to="/">Trang chủ</Link></li>
            <li className="nav-item"><Link className="nav-link fw-bold" to="/search">Tra cứu sách</Link></li>
            
            {/* Dropdown Danh mục động */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle fw-bold" href="#" role="button" data-bs-toggle="dropdown">
                Danh mục
              </a>
              <ul className="dropdown-menu border-0 shadow-sm">
                {categories.length > 0 ? (
                  categories.map(category => (
                    <li key={category.id}>
                      <Link className="dropdown-item" to={`/category/${category.id}`}>
                        {category.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li><span className="dropdown-item text-muted">Đang tải...</span></li>
                )}
              </ul>
            </li>
            
            <li className="nav-item"><Link className="nav-link fw-bold" to="/about">Về chúng tôi</Link></li>
          </ul>

          {/* 4. Cập nhật khu vực Xác thực dựa vào biến 'user' thật */}
          {user ? (
            <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
              <Link
                to={user.role === "ADMIN" ? "/admin" : user.role === "LIBRARIAN" ? "/librarian" : "/dashboard"} // sửa thành dashbord để test, chỉnh lại "/profile" khi co backend
                className="d-flex align-items-center text-decoration-none text-dark bg-light border rounded-pill p-1 pe-3 shadow-sm hover-bg-gray"
              >
                <div 
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2 fw-bold text-uppercase"
                  style={{ width: "32px", height: "32px", fontSize: "14px" }}
                >
                  {user.name ? user.name.charAt(0) : user.username.charAt(0)}
                </div>
                <span className="fw-bold small">Chào, {user.name || user.username}!</span>
              </Link>

              <button
                className="btn btn-outline-danger btn-sm fw-bold rounded-pill px-3 d-flex align-items-center"
                style={{ height: "38px" }}
                onClick={handleLogout}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="d-flex align-items-center mt-3 mt-lg-0 gap-3">
              <Link to="/login" className="text-dark fw-bold text-decoration-none">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn-primary fw-bold rounded-pill px-4">
                Đăng ký
              </Link>
            </div>
          )}
          </div>
        </div>
      <style>{`
        .hover-bg-gray:hover { background-color: #e9ecef !important; transition: background-color 0.2s ease-in-out; }
        .nav-link:hover { color: #0d6efd !important; transition: color 0.2s; }
      `}</style>
    </nav>
  );
}