import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [openLibrary, setOpenLibrary] = useState(true);

  return (
    <div className="sidebar">
      <ul>
        {/* Trang chủ */}
        <li className="sidebar-item">
          <NavLink 
            to="/admin" 
            className={({ isActive }) => isActive ? "active-link" : ""}
          >
            🏠 Trang chủ
          </NavLink>
        </li>

        {/* Quản lý thư viện (collapse) */}
        <li className="sidebar-item">

          {/* CLICK để mở/đóng */}
          <div 
            className="menu-title"
            onClick={() => setOpenLibrary(!openLibrary)}
          >
            📚 Quản lý thư viện
            <span className="arrow">
              {openLibrary ? "▼" : "▶"}
            </span>
          </div>

          {/* MENU CON */}
          {openLibrary && (
            <ul className="sub-menu">

              <li>
                <NavLink 
                  to="/admin/categories" 
                  className={({ isActive }) => isActive ? "active-link" : ""}
                >
                  Danh mục
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/admin/borrow" 
                  className={({ isActive }) => isActive ? "active-link" : ""}
                >
                  Mượn sách
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/admin/return" 
                  className={({ isActive }) => isActive ? "active-link" : ""}
                >
                  Trả sách
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/admin/books" 
                  className={({ isActive }) => isActive ? "active-link" : ""}
                >
                  Sách
                </NavLink>
              </li>

            </ul>
          )}
        </li>

        {/* Quy định */}
        <li className="sidebar-item">
          <NavLink 
            to="/admin/rules" 
            className={({ isActive }) => isActive ? "active-link" : ""}
          >
            📑 Quản lý quy định
          </NavLink>
        </li>

        {/* Thống kê */}
        <li className="sidebar-item">
          <NavLink 
            to="/admin/stats" 
            className={({ isActive }) => isActive ? "active-link" : ""}
          >
            📊 Thống kê
          </NavLink>
        </li>
      </ul>
    </div>
  );
}