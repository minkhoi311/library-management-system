import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row">
          {/* Cột 1: Giới thiệu */}
          <div className="col-md-4 mb-4">
            <h4 className="text-uppercase fw-bold text-primary mb-3">E-Library XYZ</h4>
            <p className="small text-secondary">
              Thư viện số trực tuyến cung cấp nền tảng tra cứu, mượn sách và quản lý tài liệu học tập dễ dàng, nhanh chóng. Đồng hành cùng bạn trên con đường chinh phục tri thức.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Liên kết nhanh</h5>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none text-secondary custom-link">Trang chủ</Link>
              </li>
              <li className="mb-2">
                <Link to="/search" className="text-decoration-none text-secondary custom-link">Tra cứu sách</Link>
              </li>
              <li className="mb-2">
                <Link to="/rules" className="text-decoration-none text-secondary custom-link">Quy định mượn/trả</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-decoration-none text-secondary custom-link">Liên hệ hỗ trợ</Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Thông tin liên hệ */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Thông tin liên hệ</h5>
            <ul className="list-unstyled small text-secondary">
              <li className="mb-2">📍 123 OU, Nhà Bè, TP.HCM</li>
              <li className="mb-2">✉ contact@thuvienxyz.edu.vn</li>
              <li className="mb-2">📞 0123 456 789</li>
            </ul>
            {/* Social Icons - Tạm dùng Emoji, có thể thay bằng Bootstrap Icons */}
            <div className="mt-3">
              <a href="#" className="text-secondary me-3 fs-5 custom-link text-decoration-none">📘</a>
              <a href="#" className="text-secondary me-3 fs-5 custom-link text-decoration-none">📺</a>
              <a href="#" className="text-secondary fs-5 custom-link text-decoration-none">📸</a>
            </div>
          </div>
        </div>

        <hr className="border-secondary opacity-25" />

        <div className="text-center small text-secondary mt-3">
          &copy; 2026 Bản quyền thuộc về Thư Viện XYZ.
        </div>
      </div>

      {/* Style nội bộ cho hiệu ứng hover đồng bộ với theme xanh của thư viện */}
      <style>{`
        .bg-dark {
          background-color: #1a1a1a !important;
        }
        .custom-link:hover {
          color: #0d6efd !important; /* Màu xanh primary của Bootstrap */
          transition: color 0.3s ease;
        }
      `}</style>
    </footer>
  );
}