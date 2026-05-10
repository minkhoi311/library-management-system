import React from 'react';
// Sửa đổi: Import useNavigate thay vì Navigate
import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Container, Card, Nav, Button } from 'react-bootstrap';

export default function DashboardHome() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate(); // Khởi tạo hook điều hướng

  // Kiểm tra xem URL hiện tại có phải là trang gốc của Admin hay Librarian không
  const isRoot = location.pathname === '/admin' || location.pathname === '/admin/' || 
                 location.pathname === '/librarian' || location.pathname === '/librarian/';

  const roleDisplay = user?.role === 'ADMIN' ? 'Quản trị viên (Admin)' : 'Thủ thư (Librarian)';

  const handleLogout = () => {
    logout();
    navigate("/login"); // Sử dụng navigate thay vì Navigate component
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      
      {/* =========================================
          CỘT TRÁI: SIDEBAR (MENU ĐIỀU HƯỚNG)
      ========================================= */}
      {/* Thêm d-flex flex-column để đẩy nút Đăng xuất xuống đáy */}
      <div className="bg-dark text-white p-3 shadow d-flex flex-column" style={{ width: '250px', position: 'sticky', top: 0, height: '100vh' }}>
        <h5 className="text-center mb-4 mt-3 fw-bold text-warning">⚙️ BẢNG ĐIỀU KHIỂN</h5>
        
        <Nav className="flex-column gap-2">
          
          {/* MENU CHỈ DÀNH CHO ADMIN */}
          {user?.role === 'ADMIN' && (
            <>
              <Nav.Link as={Link} to="/admin" className={`rounded ${location.pathname === '/admin' ? 'bg-primary text-white' : 'text-light'}`}>
                🏠 Tổng quan Admin
              </Nav.Link>
              <Nav.Link as={Link} to="/admin/categories" className={`rounded ${location.pathname.includes('categories') ? 'bg-primary text-white' : 'text-light'}`}>
                📑 Quản lý Danh mục
              </Nav.Link>
              <Nav.Link as={Link} to="/admin/borrow-rules" className={`rounded ${location.pathname.includes('borrow-rules') ? 'bg-primary text-white' : 'text-light'}`}>
                ⚖️ Quy định mượn
              </Nav.Link>
              <Nav.Link as={Link} to="/admin/reports" className={`rounded ${location.pathname.includes('reports') ? 'bg-primary text-white' : 'text-light'}`}>
                📊 Thống kê báo cáo
              </Nav.Link>
            </>
          )}

          {/* MENU CHỈ DÀNH CHO THỦ THƯ */}
          {user?.role === 'LIBRARIAN' && (
            <>
              <Nav.Link as={Link} to="/librarian" className={`rounded ${location.pathname === '/librarian' ? 'bg-success text-white' : 'text-light'}`}>
                🏠 Tổng quan Thủ thư
              </Nav.Link>
              <Nav.Link as={Link} to="/librarian/reservations" className={`rounded ${location.pathname.includes('reservations') ? 'bg-success text-white' : 'text-light'}`}>
                📋 Duyệt đặt trước
              </Nav.Link>
              <Nav.Link as={Link} to="/librarian/check-in" className={`rounded ${location.pathname.includes('check-in') ? 'bg-success text-white' : 'text-light'}`}>
                🟢 Trả sách
              </Nav.Link>
              <Nav.Link as={Link} to="/librarian/check-out" className={`rounded ${location.pathname.includes('check-out') ? 'bg-success text-white' : 'text-light'}`}>
                🔴 Mượn sách
              </Nav.Link>
            </>
          )}

          <Nav.Link 
            as={Link} 
            to={user?.role === 'ADMIN' ? '/admin/profile' : '/librarian/profile'} 
            className={`rounded mb-2 ${location.pathname.includes('/profile') ? 'bg-info text-dark fw-bold' : 'text-info border border-info'}`}
          >
            🧾 Hồ sơ cá nhân
          </Nav.Link>
          
        </Nav>

        {/* NÚT ĐĂNG XUẤT (mt-auto giúp đẩy nút này xuống tít dưới cùng) */}
        <div className="mt-auto">
          <Button 
            variant="outline-danger" 
            className="w-100 fw-bold d-flex align-items-center justify-content-center gap-2"
            onClick={handleLogout}
          >
            🚪 Đăng xuất
          </Button>
        </div>
      </div>

      {/* =========================================
          CỘT PHẢI: NỘI DUNG CHÍNH (OUTLET)
      ========================================= */}
      <div className="flex-grow-1 p-4 overflow-auto">
        {isRoot ? (
          /* NẾU Ở TRANG GỐC -> HIỂN THỊ CÂU CHÀO MỪNG */
          <Container className="mt-5 h-100 d-flex flex-column justify-content-center align-items-center">
            <Card className="border-0 shadow-sm rounded-4 text-center p-5 bg-white w-100" style={{ maxWidth: '800px' }}>
              <Card.Body className="py-5">
                <div className="display-1 mb-4">👋</div>
                <h1 className="fw-bold text-primary mb-3">
                  Xin chào, {user?.full_name || user?.username}!
                </h1>
                <h4 className="text-muted mb-4">
                  Chào mừng bạn đến với khu vực làm việc của <span className="text-dark fw-bold">{roleDisplay}</span>.
                </h4>
                <p className="text-secondary fs-5">
                  Vui lòng chọn một chức năng ở menu bên trái để bắt đầu công việc.
                </p>
              </Card.Body>
            </Card>
          </Container>
        ) : (
          <Outlet />
        )}
      </div>

    </div>
  );
}