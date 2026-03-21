import Header from '../components/header';
import Sidebar from '../components/sidebar';
import Footer from "../components/footer";
import { Outlet, useLocation } from "react-router-dom";

import hocTap1 from "../assets/Hoc-tap.jpg";
import hocTap2 from "../assets/Hoc-tap-4.jpg";
import hocTap3 from "../assets/Hoc-tap-5.jpg";

import '../styles/admin.css';

export default function AdminPage() {

  const location = useLocation();

  return (
    <div className="dashboard-layout">
      <Header />

      <div className="body-container">
        <Sidebar />

        <div className="content-area">

          {location.pathname === "/admin" && (
            <div id="demo" className="carousel slide" data-bs-ride="carousel">

              <div className="carousel-indicators">
                <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={hocTap1} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={hocTap2} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={hocTap3} className="d-block w-100" />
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

          <Outlet />
        </div>
      </div>

      {/* 👇 ẨN FOOTER Ở 3 TRANG */}
      {![
        "/admin/categories",
        "/admin/borrow",
        "/admin/return"
      ].includes(location.pathname) && <Footer />}
      
    </div>
  );
}

