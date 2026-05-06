import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import RegisterPage from './Register';
import api from '../api/axios';

// ======================================================================
// 1. SETUP MOCKS (GIẢ LẬP)
// ======================================================================

// Giả lập Axios API
vi.mock('../api/axios', () => ({
  default: {
    post: vi.fn(),
  },
}));

// Giả lập useNavigate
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
describe('RegisterPage Component', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
    // Giả lập window.alert vì JSDOM (môi trường test) không hỗ trợ hàm này
    vi.stubGlobal('alert', vi.fn());
  });

  // Helper function để điền form nhanh
  const fillForm = (email, username, pass, confirmPass) => {
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: email } });
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập (Username)'), { target: { value: username } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: pass } });
    fireEvent.change(screen.getByPlaceholderText('Xác nhận mật khẩu'), { target: { value: confirmPass } });
  };

  // ------------------------------------------------------------------
  // TEST CASE 1: Chức năng ẩn/hiện mật khẩu độc lập
  // ------------------------------------------------------------------
  it('cho phép ẩn/hiện mật khẩu và xác nhận mật khẩu độc lập với nhau', () => {
    render(<BrowserRouter><RegisterPage /></BrowserRouter>);

    const passInput = screen.getByPlaceholderText('Mật khẩu');
    const confirmPassInput = screen.getByPlaceholderText('Xác nhận mật khẩu');

    // Ban đầu cả 2 phải là dạng password
    expect(passInput).toHaveAttribute('type', 'password');
    expect(confirmPassInput).toHaveAttribute('type', 'password');

    // Tìm 2 icon con mắt (trả về mảng vì có 2 cái giống nhau)
    const eyeIcons = screen.getAllByText('👁️');
    
    // Click vào icon mắt của ô MẬT KHẨU
    fireEvent.click(eyeIcons[0]);
    expect(passInput).toHaveAttribute('type', 'text'); // Hiện
    expect(confirmPassInput).toHaveAttribute('type', 'password'); // Vẫn ẩn

    // Click vào icon mắt của ô XÁC NHẬN MẬT KHẨU
    fireEvent.click(eyeIcons[1]);
    expect(confirmPassInput).toHaveAttribute('type', 'text'); // Hiện
  });

  // ------------------------------------------------------------------
  // TEST CASE 2: Validate Frontend (Mật khẩu không khớp)
  // ------------------------------------------------------------------
  it('báo lỗi và không gọi API nếu mật khẩu xác nhận không khớp', async () => {
    render(<BrowserRouter><RegisterPage /></BrowserRouter>);

    fillForm('test@gmail.com', 'user1', '123456', '123456789'); // Nhập lệch pass

    const submitBtn = screen.getByRole('button', { name: 'Đăng ký' });
    fireEvent.click(submitBtn);

    // Báo lỗi ngay trên UI
    expect(screen.getByText('Mật khẩu xác nhận không trùng khớp!')).toBeInTheDocument();
    
    // Tuyệt đối KHÔNG được gọi API
    expect(api.post).not.toHaveBeenCalled();
  });

  // ------------------------------------------------------------------
  // TEST CASE 3: Đăng ký thành công
  // ------------------------------------------------------------------
  it('gọi API thành công, hiện alert và chuyển hướng về /login', async () => {
    // Giả lập API trả về thành công (HTTP 201)
    api.post.mockResolvedValueOnce({ status: 201 });

    render(<BrowserRouter><RegisterPage /></BrowserRouter>);

    fillForm('newuser@gmail.com', 'newuser123', 'Password123!', 'Password123!');

    fireEvent.click(screen.getByRole('button', { name: 'Đăng ký' }));

    // Nút phải đổi sang loading
    expect(screen.getByText('Đang xử lý...')).toBeInTheDocument();

    await waitFor(() => {
      // 1. Phải gọi đúng API kèm payload
      expect(api.post).toHaveBeenCalledWith('auth/register/', {
        email: 'newuser@gmail.com',
        username: 'newuser123',
        password: 'Password123!',
        role: 'READER'
      });

      // 2. Alert thành công phải được gọi
      expect(window.alert).toHaveBeenCalledWith('Đăng ký thẻ thư viện thành công! Vui lòng đăng nhập.');

      // 3. Phải điều hướng về trang đăng nhập
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });
  });

  // ------------------------------------------------------------------
  // TEST CASE 4: Xử lý lỗi từ Backend (Tài khoản/Email đã tồn tại)
  // ------------------------------------------------------------------
  it('hiển thị lỗi cụ thể nếu Backend trả về thông báo lỗi chi tiết', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    // Giả lập lỗi 400 Bad Request từ Django (Username đã tồn tại)
    api.post.mockRejectedValueOnce({
      response: {
        data: { username: ['Tên đăng nhập này đã được sử dụng.'] }
      }
    });

    render(<BrowserRouter><RegisterPage /></BrowserRouter>);

    fillForm('exist@gmail.com', 'existuser', '123', '123');
    fireEvent.click(screen.getByRole('button', { name: 'Đăng ký' }));

    await waitFor(() => {
      // Lỗi được extract từ object backend phải hiện lên màn hình
      expect(screen.getByText('username: Tên đăng nhập này đã được sử dụng.')).toBeInTheDocument();
    });

    consoleErrorSpy.mockRestore();
  });

  // ------------------------------------------------------------------
  // TEST CASE 5: Xử lý lỗi mạng (Network Error)
  // ------------------------------------------------------------------
  it('hiển thị lỗi chung nếu gọi API thất bại không rõ nguyên nhân', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    // Giả lập sập server / mất mạng
    api.post.mockRejectedValueOnce(new Error('Network Error'));

    render(<BrowserRouter><RegisterPage /></BrowserRouter>);

    fillForm('test@gmail.com', 'user', '123', '123');
    fireEvent.click(screen.getByRole('button', { name: 'Đăng ký' }));

    await waitFor(() => {
      expect(screen.getByText('Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!')).toBeInTheDocument();
    });

    consoleErrorSpy.mockRestore();
  });

});