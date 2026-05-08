import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProfileForm from '../ProfileForm';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../api/axios';

vi.mock('../../../api/axios', () => ({ default: { patch: vi.fn() } }));

const mockLogin = vi.fn();
const mockUser = {
  username: 'testuser',
  full_name: 'Test User',
  email: 'test@test.com',
  phone: '0901234567',
  address: '123 Street',
  role: 'READER',
  avatar: null,
};

vi.mock('../../../context/AuthContext', () => ({
  useAuth: vi.fn(),
}));

describe('ProfileForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ user: mockUser, login: mockLogin });
  });

  const renderComponent = () => render(<MemoryRouter><ProfileForm /></MemoryRouter>);

  it('renders user info in form', () => {
    renderComponent();
    expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test@test.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('123 Street')).toBeInTheDocument();
    expect(screen.getByDisplayValue('0901234567')).toBeInTheDocument();
  });

  it('submits updated profile successfully', async () => {
    api.patch.mockResolvedValue({ data: { avatar: 'http://new-avatar.png' } });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Nhập họ và tên...'), { target: { value: 'New Name' } });
    fireEvent.click(screen.getByRole('button', { name: /Lưu thay đổi/i }));
    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith('users/current-user/', expect.any(FormData), {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      expect(mockLogin).toHaveBeenCalledWith(
        expect.objectContaining({ full_name: 'New Name', avatar: 'http://new-avatar.png' }),
        null
      );
    });
    expect(screen.getByText('Cập nhật thông tin thành công!')).toBeInTheDocument();
  });

  it('displays phone validation error', async () => {
    api.patch.mockRejectedValue({ response: { data: { phone: ['Số điện thoại chỉ được chứa các chữ số.'] } } });
    renderComponent();
    fireEvent.click(screen.getByRole('button', { name: /Lưu thay đổi/i }));
    expect(await screen.findByText('Số điện thoại chỉ được chứa các chữ số.')).toBeInTheDocument();
  });

  it('renders link to change password', () => {
    renderComponent();
    expect(screen.getByText('Đổi mật khẩu').closest('a')).toHaveAttribute('href', '/change-password');
  });
});