import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li className="sidebar-item">
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
            🏠 Trang chủ
          </NavLink>
        </li>
        <li className="sidebar-item">
          📚 Quản lý thư viện
          <ul className="sub-menu">
            <li>
              <NavLink to="/categories" className={({ isActive }) => isActive ? "active-link" : ""}>
                Danh mục
              </NavLink>
            </li>
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
                Sách
              </NavLink>
            </li>
          </ul>
        </li>
        <li className="sidebar-item">
          <NavLink to="/rules" className={({ isActive }) => isActive ? "active-link" : ""}>
            📑 Quản lý quy định
          </NavLink>
        </li>
        <li className="sidebar-item">
          <NavLink to="/stats" className={({ isActive }) => isActive ? "active-link" : ""}>
            📊 Thống kê
          </NavLink>
        </li>
      </ul>
    </div>
  );
}