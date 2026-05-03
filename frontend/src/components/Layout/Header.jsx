import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from './../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { scrollToTop } from "../Layout/ScrollToTop";
import { Navbar, Nav, NavDropdown, Container, Button, Image } from 'react-bootstrap';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [categories, setCategories] = useState([]);

  // 1. KIỂM TRA ĐƯỜNG DẪN ĐỂ XÁC ĐỊNH GIAO DIỆN HIỂN THỊ
  const isAdminPath = location.pathname.startsWith('/admin');
  const isLibrarianPath = location.pathname.startsWith('/librarian');
  const isPublicPath = !isAdminPath && !isLibrarianPath;

  // 2. CHỈ TẢI DANH MỤC KHI Ở TRANG ĐỘC GIẢ 
  useEffect(() => {
    if (isPublicPath) {
      api.get('categories/')
        .then(response => setCategories(response.data.results || response.data))
        .catch(error => console.error("Lỗi tải danh mục:", error));
    }
  }, [isPublicPath]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getBrandInfo = () => {
    if (isAdminPath) return { text: "ADMIN DASHBOARD", link: "/admin" };
    if (isLibrarianPath) return { text: "THỦ THƯ DASHBOARD", link: "/librarian/" };
    return { text: "THƯ VIỆN XYZ", link: "/" };
  };
  const brandInfo = getBrandInfo();

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top">
      <Container>
        
        {/* LOGO */}
        <Navbar.Brand 
          as={Link} 
          to={brandInfo.link} 
          onClick={scrollToTop}
          className={`fw-bold d-flex align-items-center ${isPublicPath ? 'text-primary' : 'text-dark'}`}
        >
          <span className="fs-3 me-2">📚</span>
          {brandInfo.text}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto gap-lg-4 ms-lg-4 mb-2 mb-lg-0">
            
            {/* --- MENU DÀNH CHO ADMIN --- */}
            {isAdminPath && (
              <>
                <Nav.Link as={Link} to="categories" onClick={scrollToTop} className="fw-bold">Quản lý danh mục</Nav.Link>
                <Nav.Link as={Link} to="borrow-rules" onClick={scrollToTop} className="fw-bold">Quy định mượn</Nav.Link>
                <Nav.Link as={Link} to="reports" onClick={scrollToTop} className="fw-bold">Thống kê</Nav.Link>
              </>
            )}

            {/* --- MENU DÀNH CHO THỦ THƯ (Cập nhật 2 chức năng mới) --- */}
            {isLibrarianPath && (
              <>
                <Nav.Link as={Link} to="/" onClick={scrollToTop} className="fw-bold text-dark">
                  Trang chủ
                </Nav.Link>
                <Nav.Link as={Link} to="/search" onClick={scrollToTop} className="fw-bold">
                  Tra cứu sách
                </Nav.Link>
                {/* Nút này chỉ hiện khi admin hoặc thủ thư đăng nhập */}
               {(user?.role === "ADMIN" || user?.role === "LIBRARIAN" || user?.username === 'admin') && (
                <Nav.Link as={Link} to="/librarian/terminal" onClick={scrollToTop} className="fw-bold text-danger">Quầy Thủ Thư
                 </Nav.Link>
               )}

                {/* DROPDOWN MENU DANH MỤC */}
                <Nav.Link as={Link} to="reservations" onClick={scrollToTop} className="fw-bold text-success">Duyệt đặt trước</Nav.Link>
                <Nav.Link as={Link} to="/librarian/check-out" onClick={scrollToTop} className="fw-bold text-primary">Cho mượn sách (Xuất)</Nav.Link>
                <Nav.Link as={Link} to="/librarian/check-in" onClick={scrollToTop} className="fw-bold text-warning">Nhận trả sách (Nhập)</Nav.Link>
              </>
            )}

            {/* --- MENU DÀNH CHO ĐỘC GIẢ --- */}
            {isPublicPath && (
              <>
                <Nav.Link as={Link} to="/" onClick={scrollToTop} className="fw-bold text-dark">Trang chủ</Nav.Link>
                <Nav.Link as={Link} to="/search" onClick={scrollToTop} className="fw-bold">Tra cứu sách</Nav.Link>
                
                <NavDropdown title="Danh mục" id="basic-nav-dropdown" className="fw-bold">
                  {categories.length > 0 ? (
                    categories.map(category => (
                      <NavDropdown.Item 
                        key={category.id || category.category_id} 
                        as={Link} 
                        to={`/search?category=${category.id || category.category_id}`}
                        onClick={scrollToTop}
                      >
                        {category.name}
                      </NavDropdown.Item>
                    ))
                  ) : (
                    <NavDropdown.Item disabled>Đang tải...</NavDropdown.Item>
                  )}
                </NavDropdown>

                <Nav.Link as={Link} to="/about" onClick={scrollToTop} className="fw-bold">Về chúng tôi</Nav.Link>
              </>
            )}
          </Nav>

          {/* KHU VỰC THÔNG TIN NGƯỜI DÙNG & ĐĂNG XUẤT */}
          {user ? (
            <div className="d-flex align-items-center gap-3">
              
              {/* Nút tắt về Khu vực quản trị nếu nhân viên đang ở trang public */}
              {isPublicPath && user.role === 'ADMIN' && (
                <Button as={Link} to="/admin" variant="warning" size="sm" className="fw-bold rounded-pill px-3 shadow-sm">
                  Khu vực Admin ➜
                </Button>
              )}
              {isPublicPath && user.role === 'LIBRARIAN' && (
                <Button as={Link} to="/librarian/reservations" variant="success" size="sm" className="fw-bold rounded-pill px-3 shadow-sm text-white">
                  Khu vực Thủ thư ➜
                </Button>
              )}

              <Link
                to={isPublicPath ? "/profile" : "#"} 
                className="d-flex align-items-center text-decoration-none text-dark bg-light border rounded-pill p-1 pe-3 shadow-sm"
              >
                <Image
                  src={user.avatar || `https://ui-avatars.com/api/?name=U&background=0D8ABC&color=fff&size=32`}
                  alt="avatar"
                  roundedCircle
                  className="me-2"
                  style={{ width: "32px", height: "32px", objectFit: "cover" }}
                />
                <span className="fw-bold small">Chào, {user.full_name || user.username}!</span>
              </Link>
              
              <Button 
                variant="outline-danger" 
                size="sm" 
                className="fw-bold rounded-pill px-3" 
                onClick={handleLogout}
              >
                Đăng xuất
              </Button>
            </div>
          ) : (
            <div className="d-flex align-items-center mt-3 mt-lg-0 gap-3">
              <Link to="/login" className="text-dark fw-bold text-decoration-none" onClick={scrollToTop}>
                Đăng nhập
              </Link>
              <Link to="/register" className="btn btn-primary fw-bold rounded-pill px-4" onClick={scrollToTop}>
                Đăng ký
              </Link>
            </div>
          )}
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}