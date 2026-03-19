import { useState } from 'react';
import Header from '../components/header';
import Sidebar from '../components/sidebar';
import Footer from "../components/footer";

import hocTap1 from "../assets/Hoc-tap.jpg";
import hocTap2 from "../assets/Hoc-tap-4.jpg";
import hocTap3 from "../assets/Hoc-tap-5.jpg";

import '../styles/admin.css';


export default function AdminPage() {


  return (
    <div className="dashboard-layout">
      {/* Phần trên cùng */}
      <Header />

      {/* Phần thân chứa Sidebar và Content */}
      <div className="body-container">
        {/* Phần bên trái */}
        <Sidebar />

        {/* Phần bên phải - Khu vực hiển thị Content */}
        <div className="content-area">
            <div id="demo" className="carousel slide" data-bs-ride="carousel">
            {/* Indicators */}
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
              <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>

            </div>

            {/* Slides */}
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={hocTap1} className="d-block w-100" alt="Ảnh 1" />
              </div>
              <div className="carousel-item">
                <img src={hocTap2} className="d-block w-100" alt="Ảnh 2" />
              </div>
              <div className="carousel-item">
                <img src={hocTap3} className="d-block w-100" alt="Ảnh 3" />
              </div>
            </div>

            {/* Controls */}
            <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>

        </div>
      </div>
      <Footer />

    </div>
  );
}