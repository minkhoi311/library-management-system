import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ChangePassword from './ChangePassword';
import api from '../api/axios';

// ======================================================================
// 1. SETUP MOCKS (GIẢ LẬP)
// ======================================================================

vi.mock('../api/axios', () => ({
  default: {
    patch: vi.fn(),
  },
}));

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
describe('ChangePassword Component', () => {

  beforeEach(() => {
    vi.clearAllMocks();
    // Đã xóa vi.useFakeTimers() ở đây để thời gian trôi tự nhiên
  });

  const fillForm = (oldPass, newPass, confirmPass) => {
    fireEvent.change(document.querySelector('input[name="old_password"]'), { target: { value: oldPass } });
    fireEvent.change(document.querySelector('input[name="new_password"]'), { target: { value: newPass } });
    fireEvent.change(document.querySelector('input[name="confirm_password"]'), { target: { value: confirmPass } });
  };

  // ------------------------------------------------------------------
  // TEST CASE 1: Render giao diện
  // ------------------------------------------------------------------
  it('hiển thị đầy đủ form và các ô nhập mật khẩu', () => {
    render(<BrowserRouter><ChangePassword /></BrowserRouter>);
    expect(screen.getByText('MẬT KHẨU HIỆN TẠI')).toBeInTheDocument();
    expect(screen.getByText('MẬT KHẨU MỚI')).toBeInTheDocument();
    expect(screen.getByText('XÁC NHẬN MẬT KHẨU MỚI')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Lưu mật khẩu mới' })).toBeInTheDocument();
  });

  // ------------------------------------------------------------------
  // TEST CASE 2: Frontend Validation (Mật khẩu xác nhận sai)
  // ------------------------------------------------------------------
  it('báo lỗi và không gọi API nếu mật khẩu xác nhận không khớp', async () => {
    render(<BrowserRouter><ChangePassword /></BrowserRouter>);

    fillForm('OldPass123', 'NewPass123', 'WrongConfirm456');
    fireEvent.click(screen.getByRole('button', { name: 'Lưu mật khẩu mới' }));

    // Giờ thì findByText sẽ hoạt động trơn tru
    expect(await screen.findByText('Mật khẩu xác nhận không trùng khớp!')).toBeInTheDocument();
    expect(api.patch).not.toHaveBeenCalled();
  });

  // ------------------------------------------------------------------
  // TEST CASE 3: Thành công & Chuyển hướng sau 2 giây
  // ------------------------------------------------------------------
  it('gọi API thành công, hiện thông báo và tự động chuyển trang sau 2 giây', async () => {
    api.patch.mockResolvedValueOnce({
      data: { message: 'Đổi mật khẩu thành công tuyệt đối!' }
    });

    render(<BrowserRouter><ChangePassword /></BrowserRouter>);

    fillForm('OldPass123', 'NewPass123', 'NewPass123');
    fireEvent.click(screen.getByRole('button', { name: 'Lưu mật khẩu mới' }));

    // 1. Chờ thông báo xuất hiện
    expect(await screen.findByText('Đổi mật khẩu thành công tuyệt đối!')).toBeInTheDocument();

    // 2. Chờ 2 giây thực tế để hàm setTimeout kích hoạt việc chuyển trang. 
    // Chúng ta nới lỏng timeout của riêng hàm waitFor này lên 3000ms (3 giây)
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/profile');
    }, { timeout: 3000 });
  });

  // ------------------------------------------------------------------
  // TEST CASE 4: Xử lý lỗi từ Backend (Sai mật khẩu cũ)
  // ------------------------------------------------------------------
  it('hiển thị đúng thông báo lỗi nếu Backend báo sai mật khẩu cũ', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    api.patch.mockRejectedValueOnce({
      response: {
        data: { old_password: ['Mật khẩu cũ không chính xác.'] }
      }
    });

    render(<BrowserRouter><ChangePassword /></BrowserRouter>);

    fillForm('WrongOldPass', 'NewPass123', 'NewPass123');
    fireEvent.click(screen.getByRole('button', { name: 'Lưu mật khẩu mới' }));

    expect(await screen.findByText('Mật khẩu cũ không chính xác.')).toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });

});