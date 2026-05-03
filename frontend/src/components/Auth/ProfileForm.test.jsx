import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ProfileForm from './ProfileForm';
import api from '../../api/axios';

// ======================================================================
// 1. SETUP MOCKS (GIẢ LẬP)
// ======================================================================

// Giả lập Axios API
vi.mock('../../api/axios', () => ({
  default: {
    patch: vi.fn(),
  },
}));

// Giả lập AuthContext
const mockLogin = vi.fn();
let mockUser = {
  username: 'testuser',
  full_name: 'Nguyễn Văn Test',
  email: 'test@example.com',
  phone: '0901234567',
  address: '123 Đường ABC',
  role: 'READER', // Đổi thành ADMIN hoặc LIBRARIAN để test các case khác
  avatar: null,
};

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: mockUser,
    login: mockLogin,
  }),
}));

describe('ProfileForm Component', () => {

  // Sửa lỗi JSDOM không hỗ trợ URL.createObjectURL khi test upload ảnh
  beforeAll(() => {
    global.URL.createObjectURL = vi.fn(() => 'mock-image-url');
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ------------------------------------------------------------------
  // TEST CASE 1: Render đúng dữ liệu từ Context
  // ------------------------------------------------------------------
  it('hiển thị đúng thông tin user hiện tại lên các ô input', () => {
    render(
      <BrowserRouter>
        <ProfileForm />
      </BrowserRouter>
    );

    // Kiểm tra các ô input có chứa đúng dữ liệu mặc định không
    expect(screen.getByDisplayValue('Nguyễn Văn Test')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('0901234567')).toBeInTheDocument();
    expect(screen.getByDisplayValue('123 Đường ABC')).toBeInTheDocument();

    // Kiểm tra logic hiển thị Role
    expect(screen.getByText('Độc giả Thư Viện XYZ')).toBeInTheDocument();
    
    // Kiểm tra nút Đổi mật khẩu
    expect(screen.getByText('Đổi mật khẩu')).toBeInTheDocument();
  });


  // ------------------------------------------------------------------
  // TEST CASE 2: Cập nhật thông tin THÀNH CÔNG
  // ------------------------------------------------------------------
  it('gọi API patch và hiển thị thông báo thành công khi submit form', async () => {
    // Giả lập API trả về thành công
    api.patch.mockResolvedValueOnce({
      data: { avatar: 'new-avatar-url.jpg' }
    });

    render(
      <BrowserRouter>
        <ProfileForm />
      </BrowserRouter>
    );

    // Lấy các ô input
    const nameInput = screen.getByPlaceholderText('Nhập họ và tên...');
    const phoneInput = screen.getByPlaceholderText('Nhập số điện thoại...');

    // Người dùng gõ thay đổi thông tin
    fireEvent.change(nameInput, { target: { name: 'full_name', value: 'Tên Đã Đổi' } });
    fireEvent.change(phoneInput, { target: { name: 'phone', value: '0999999999' } });

    // Bấm nút Lưu thay đổi
    const submitBtn = screen.getByRole('button', { name: 'Lưu thay đổi' });
    fireEvent.click(submitBtn);

    // Chờ và kiểm tra:
    await waitFor(() => {
      // 1. Alert thành công xuất hiện
      expect(screen.getByText('Cập nhật thông tin thành công!')).toBeInTheDocument();
    });

    // 2. API patch phải được gọi đúng 1 lần
    expect(api.patch).toHaveBeenCalledTimes(1);
    expect(api.patch).toHaveBeenCalledWith(
      'users/current-user/',
      expect.any(FormData), // Dữ liệu gửi đi là FormData
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );

    // 3. Hàm login (cập nhật context) phải được gọi với user mới
    expect(mockLogin).toHaveBeenCalledTimes(1);
    expect(mockLogin).toHaveBeenCalledWith(
      expect.objectContaining({
        full_name: 'Tên Đã Đổi',
        phone: '0999999999',
        avatar: 'new-avatar-url.jpg'
      }),
      null // Vì trong test môi trường Nodejs localStorage.getItem có thể trả về null nếu chưa mock
    );
  });


  // ------------------------------------------------------------------
  // TEST CASE 3: Cập nhật thông tin THẤT BẠI (Backend báo lỗi)
  // ------------------------------------------------------------------
  it('hiển thị thông báo lỗi từ backend khi submit thất bại', async () => {
    // Giả lập API quăng lỗi (VD: Lỗi validate số điện thoại từ Django)
    api.patch.mockRejectedValueOnce({
      response: {
        data: { phone: ['Số điện thoại không hợp lệ hoặc đã tồn tại.'] }
      }
    });

    render(
      <BrowserRouter>
        <ProfileForm />
      </BrowserRouter>
    );

    // Bấm nút Lưu thay đổi luôn
    const submitBtn = screen.getByRole('button', { name: 'Lưu thay đổi' });
    fireEvent.click(submitBtn);

    // Chờ và kiểm tra Alert lỗi xuất hiện đúng nội dung backend trả về
    await waitFor(() => {
      expect(screen.getByText('Số điện thoại không hợp lệ hoặc đã tồn tại.')).toBeInTheDocument();
    });

    // Đảm bảo hàm login KHÔNG bị gọi nếu update lỗi
    expect(mockLogin).not.toHaveBeenCalled();
  });

});