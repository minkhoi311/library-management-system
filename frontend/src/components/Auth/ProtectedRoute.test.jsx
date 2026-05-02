import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProtectedRoute from './ProtectedRoute';

// ======================================================================
// 1. SETUP MOCKS (GIẢ LẬP)
// ======================================================================
vi.mock('react-router-dom', () => ({
  Navigate: ({ to }) => <div data-testid="redirect-url">{to}</div>
}));

// Giả lập hook useAuth để điều khiển trạng thái đăng nhập
const mockUseAuth = vi.fn();
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => mockUseAuth()
}));

// ======================================================================
// 2. BẮT ĐẦU TEST SUITE
// ======================================================================
describe('ProtectedRoute Component', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ------------------------------------------------------------------
  // TEST CASE 1: CHƯA ĐĂNG NHẬP
  // ------------------------------------------------------------------
  it('chuyển hướng về /login nếu user chưa đăng nhập', () => {
    // Ép trạng thái: Không có user
    mockUseAuth.mockReturnValue({ user: null });

    render(
      <ProtectedRoute>
        <div data-testid="secret-content">Nội dung bí mật</div>
      </ProtectedRoute>
    );

    // 1. Đảm bảo nội dung bí mật KHÔNG bị lộ
    expect(screen.queryByTestId('secret-content')).not.toBeInTheDocument();
    
    // 2. Đảm bảo bị đá về trang login
    expect(screen.getByTestId('redirect-url')).toHaveTextContent('/login');
  });

  // ------------------------------------------------------------------
  // TEST CASE 2: ĐÃ ĐĂNG NHẬP NHƯNG SAI ROLE (Vượt rào)
  // ------------------------------------------------------------------
  it('chuyển hướng về trang chủ (/) nếu user không có quyền truy cập', () => {
    // Ép trạng thái: User là Độc giả (READER)
    mockUseAuth.mockReturnValue({ 
      user: { username: 'reader', role: 'READER' } 
    });

    render(
      // Giả sử đây là route chỉ dành cho ADMIN và LIBRARIAN
      <ProtectedRoute allowedRoles={['ADMIN', 'LIBRARIAN']}>
        <div data-testid="admin-content">Trang quản trị viên</div>
      </ProtectedRoute>
    );

    // 1. Đảm bảo trang quản trị KHÔNG bị lộ
    expect(screen.queryByTestId('admin-content')).not.toBeInTheDocument();
    
    // 2. Đảm bảo bị đá về trang chủ
    expect(screen.getByTestId('redirect-url')).toHaveTextContent('/');
  });

  // ------------------------------------------------------------------
  // TEST CASE 3: ĐĂNG NHẬP VÀ ĐÚNG ROLE
  // ------------------------------------------------------------------
  it('hiển thị component con (children) nếu đăng nhập và đúng role', () => {
    // Ép trạng thái: User là Thủ thư (LIBRARIAN)
    mockUseAuth.mockReturnValue({ 
      user: { username: 'librarian', role: 'LIBRARIAN' } 
    });

    render(
      <ProtectedRoute allowedRoles={['ADMIN', 'LIBRARIAN']}>
        <div data-testid="librarian-content">Chức năng duyệt đơn</div>
      </ProtectedRoute>
    );

    // Nội dung hợp lệ phải được render ra màn hình
    expect(screen.getByTestId('librarian-content')).toBeInTheDocument();
    
    // Không hề bị chuyển hướng (Không có thẻ Navigate nào xuất hiện)
    expect(screen.queryByTestId('redirect-url')).not.toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // TEST CASE 4: CHỈ YÊU CẦU ĐĂNG NHẬP (KHÔNG XÉT ROLE)
  // ------------------------------------------------------------------
  it('hiển thị component con nếu chỉ yêu cầu đăng nhập chung chung', () => {
    // Ép trạng thái: Bất kỳ user nào
    mockUseAuth.mockReturnValue({ 
      user: { username: 'reader', role: 'READER' } 
    });

    render(
      // Không truyền allowedRoles (Ví dụ: Trang Hồ sơ cá nhân)
      <ProtectedRoute>
        <div data-testid="public-profile">Hồ sơ cá nhân</div>
      </ProtectedRoute>
    );

    expect(screen.getByTestId('public-profile')).toBeInTheDocument();
    expect(screen.queryByTestId('redirect-url')).not.toBeInTheDocument();
  });

});