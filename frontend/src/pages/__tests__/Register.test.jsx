import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RegisterPage from '../Register';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({ default: { post: vi.fn() } }));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate, Link: actual.Link };
});

describe('RegisterPage', () => {
  beforeEach(() => vi.clearAllMocks());

  const renderComponent = () => render(<MemoryRouter><RegisterPage /></MemoryRouter>);

  it('shows error if confirm password mismatch', async () => {
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập (Username)'), { target: { value: 'user' } });
    const pwdInputs = screen.getAllByPlaceholderText('Mật khẩu');
    fireEvent.change(pwdInputs[0], { target: { value: 'Pass123!' } });
    fireEvent.change(screen.getByPlaceholderText('Xác nhận mật khẩu'), { target: { value: 'Mismatch1' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng ký/i }));
    expect(await screen.findByText('Mật khẩu xác nhận không trùng khớp!')).toBeInTheDocument();
  });

  it('registers successfully and navigates to login', async () => {
    window.alert = vi.fn();
    api.post.mockResolvedValue({ data: {} });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'new@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập (Username)'), { target: { value: 'newuser' } });
    const pwdInputs = screen.getAllByPlaceholderText('Mật khẩu');
    fireEvent.change(pwdInputs[0], { target: { value: 'StrongPass1!' } });
    fireEvent.change(screen.getByPlaceholderText('Xác nhận mật khẩu'), { target: { value: 'StrongPass1!' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng ký/i }));
    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('auth/register/', {
        email: 'new@test.com',
        username: 'newuser',
        password: 'StrongPass1!',
        role: 'READER',
      });
      expect(window.alert).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });
  });

  it('displays backend error on failure', async () => {
    api.post.mockRejectedValue({ response: { data: { username: ['A user with that username already exists.'] } } });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'dup@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập (Username)'), { target: { value: 'dup' } });
    const pwdInputs = screen.getAllByPlaceholderText('Mật khẩu');
    fireEvent.change(pwdInputs[0], { target: { value: 'Pass123!' } });
    fireEvent.change(screen.getByPlaceholderText('Xác nhận mật khẩu'), { target: { value: 'Pass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng ký/i }));
    expect(await screen.findByText(/username: A user with that username already exists\./i)).toBeInTheDocument();
  });
});