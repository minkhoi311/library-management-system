import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from './Login';
import api from '../api/axios';

// ======================================================================
// 1. SETUP MOCKS (GIẢ LẬP)
// ======================================================================

// Giả lập API Axios
vi.mock('../api/axios', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

// Giả lập AuthContext
const mockLogin = vi.fn();
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    login: mockLogin,
  }),
}));

// Giả lập useNavigate của React Router
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// ======================================================================
// 2. BẮT ĐẦU TEST SUITE
// ======================================================================
describe('LoginPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ------------------------------------------------------------------
  // TEST CASE 1: Render giao diện cơ bản & Chức năng Ẩn/Hiện mật khẩu
  // ------------------------------------------------------------------
  it('render đúng các thành phần và có thể ẩn/hiện mật khẩu', () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    // Kiểm tra các ô input có xuất hiện không
    const usernameInput = screen.getByPlaceholderText('Tên đăng nhập');
    const passwordInput = screen.getByPlaceholderText('Mật khẩu');
    expect(usernameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    
    // Mặc định ô mật khẩu phải bị ẩn (type="password")
    expect(passwordInput).toHaveAttribute('type', 'password');

    // Bấm vào icon con mắt
    const eyeIcon = screen.getByText('👁️');
    fireEvent.click(eyeIcon);

    // Ô mật khẩu phải chuyển thành dạng text và icon đổi thành con khỉ che mắt
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(screen.getByText('🙈')).toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // TEST CASE 2: Đăng nhập thành công với vai trò ADMIN
  // ------------------------------------------------------------------
  it('gọi API thành công, lưu Context và điều hướng Admin về /admin', async () => {
    // 1. Giả lập API gọi lấy Token thành công
    api.post.mockResolvedValueOnce({
      data: { access_token: 'fake-jwt-token' }
    });

    // 2. Giả lập API lấy thông tin User thành công (Role Admin)
    const mockAdminUser = { username: 'admin_1', role: 'ADMIN' };
    api.get.mockResolvedValueOnce({
      data: mockAdminUser
    });

    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    // Người dùng gõ tài khoản, mật khẩu
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'admin' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: '123456' } });

    // Bấm nút Đăng nhập
    const submitBtn = screen.getByRole('button', { name: 'Đăng nhập' });
    fireEvent.click(submitBtn);

    // Nút phải đổi sang trạng thái "Đang xử lý..."
    expect(screen.getByText('Đang xử lý...')).toBeInTheDocument();

    await waitFor(() => {
      // 1. Kiểm tra API lấy token được gọi với đúng cấu trúc form-urlencoded
      expect(api.post).toHaveBeenCalledTimes(1);
      expect(api.post).toHaveBeenCalledWith('o/token/', expect.any(URLSearchParams), expect.any(Object));

      // 2. Kiểm tra API lấy User được gọi với header chứa Token vừa lấy
      expect(api.get).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith('users/current-user/', {
        headers: { Authorization: 'Bearer fake-jwt-token' }
      });

      // 3. Kiểm tra Context login được lưu
      expect(mockLogin).toHaveBeenCalledWith(mockAdminUser, 'fake-jwt-token');

      // 4. Kiểm tra điều hướng đúng trang
      expect(mockNavigate).toHaveBeenCalledWith('/admin');
    });
  });

  // ------------------------------------------------------------------
  // TEST CASE 3: Đăng nhập thành công với vai trò READER
  // ------------------------------------------------------------------
  it('điều hướng Reader về trang chủ (/) sau khi đăng nhập', async () => {
    api.post.mockResolvedValueOnce({ data: { access_token: 'fake-token' } });
    api.get.mockResolvedValueOnce({ data: { username: 'reader', role: 'READER' } });

    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'reader' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/'); // Reader về trang chủ
    });
  });

  // ------------------------------------------------------------------
  // TEST CASE 4: Xử lý lỗi sai tài khoản / mật khẩu
  // ------------------------------------------------------------------
  it('hiển thị thông báo lỗi khi sai thông tin đăng nhập', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    // Giả lập Backend quăng lỗi 401 Invalid credentials (giống Django OAuth Toolkit)
    api.post.mockRejectedValueOnce({
      response: {
        data: { error_description: 'Invalid credentials given.' }
      }
    });

    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'wronguser' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: 'wrongpass' } });
    fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }));

    // Chờ thông báo lỗi xuất hiện
    await waitFor(() => {
      expect(screen.getByText('Tên đăng nhập hoặc mật khẩu không đúng!')).toBeInTheDocument();
    });

    // Không được gọi hàm get user, không lưu context, không chuyển trang
    expect(api.get).not.toHaveBeenCalled();
    expect(mockLogin).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });

});