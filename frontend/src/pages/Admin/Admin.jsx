import React from 'react';
import Header from '../../components/Layout/Header';
import Sidebar from '../../components/Layout/Sidebar';
import Footer from "../../components/Layout/Footer";
// BỔ SUNG IMPORT CÁC HOOK BỊ THIẾU
import { Outlet, useLocation, useNavigate } from "react-router-dom"; 

import hocTap1 from "../../assets/Hoc-tap.jpg";
import hocTap2 from "../../assets/Hoc-tap-4.jpg";
import hocTap3 from "../../assets/Hoc-tap-5.jpg";

export default function Admin() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="dashboard-layout">
      <Header />

      <div className="body-container">
        <Sidebar />

        <div className="content-area">
          <div className="mode-tabs-container">
            <div 
              className={`mode-tab ${location.pathname.includes('/admin') ? 'active' : ''}`}
              onClick={() => navigate('/admin')}
            >
              QUẢN TRỊ VIÊN
            </div>
            <div 
              className={`mode-tab ${location.pathname === '/reader' ? 'active' : ''}`}
              onClick={() => navigate('/reader')}
              style={{ cursor: 'pointer' }}
            >
              ĐỘC GIẢ
            </div>
          </div>

          {location.pathname === "/admin" && (
            <div id="demo" className="carousel slide" data-bs-ride="carousel">

              <div className="carousel-indicators">
                <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={hocTap1} className="d-block w-100" alt="slide 1" />
                </div>
                <div className="carousel-item">
                  <img src={hocTap2} className="d-block w-100" alt="slide 2" />
                </div>
                <div className="carousel-item">
                  <img src={hocTap3} className="d-block w-100" alt="slide 3" />
                </div>
              </div>

              <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          )}

          {/* Nội dung các trang con sẽ render ở đây */}
          <Outlet />
        </div>
      </div>

      {/* Ẩn footer ở các trang nghiệp vụ để màn hình được gọn */}
      {![
        "/admin/categories",
        "/admin/borrow",
        "/admin/return"
      ].includes(location.pathname) && <Footer />}
      
    </div>
  );
}