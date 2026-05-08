import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from '../Login';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({ default: { post: vi.fn(), get: vi.fn() } }));

const mockLogin = vi.fn();
const mockNavigate = vi.fn();

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ login: mockLogin, user: null }),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate, Link: actual.Link };
});

describe('LoginPage', () => {
  beforeEach(() => vi.clearAllMocks());

  const renderComponent = () => render(<MemoryRouter><LoginPage /></MemoryRouter>);

  it('renders login form', () => {
    renderComponent();
    expect(screen.getByPlaceholderText('Tên đăng nhập')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Mật khẩu')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /đăng nhập/i })).toBeInTheDocument();
  });

  it('shows error on invalid credentials', async () => {
    api.post.mockRejectedValue({ response: { data: { error_description: 'Invalid credentials given.' } } });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'wrong' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng nhập/i }));
    expect(await screen.findByText('Tên đăng nhập hoặc mật khẩu không đúng!')).toBeInTheDocument();
  });

  it('logs in ADMIN and navigates to /admin', async () => {
    api.post.mockResolvedValue({ data: { access_token: 'admin-token' } });
    api.get.mockResolvedValue({ data: { username: 'admin', role: 'ADMIN', email: 'admin@test.com' } });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'admin' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: 'pass' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng nhập/i }));
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith(
        { username: 'admin', role: 'ADMIN', email: 'admin@test.com' },
        'admin-token'
      );
      expect(mockNavigate).toHaveBeenCalledWith('/admin');
    });
  });

  it('logs in READER and navigates to /', async () => {
    api.post.mockResolvedValue({ data: { access_token: 'reader-token' } });
    api.get.mockResolvedValue({ data: { username: 'reader', role: 'READER', email: 'reader@test.com' } });
    renderComponent();
    fireEvent.change(screen.getByPlaceholderText('Tên đăng nhập'), { target: { value: 'reader' } });
    fireEvent.change(screen.getByPlaceholderText('Mật khẩu'), { target: { value: 'pass' } });
    fireEvent.click(screen.getByRole('button', { name: /đăng nhập/i }));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
  });

  it('toggles password visibility', () => {
    renderComponent();
    const passwordInput = screen.getByPlaceholderText('Mật khẩu');
    expect(passwordInput).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByText('👁️'));
    expect(passwordInput).toHaveAttribute('type', 'text');
    fireEvent.click(screen.getByText('🙈'));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});