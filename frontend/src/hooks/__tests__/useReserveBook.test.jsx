import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useReserveBook } from '../useReserveBook';
import api from '../../api/axios';

vi.mock('../../api/axios', () => ({ default: { post: vi.fn() } }));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('useReserveBook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const wrapper = ({ children }) => <MemoryRouter>{children}</MemoryRouter>;

  it('redirects to login if no token', async () => {
    const { result } = renderHook(() => useReserveBook(), { wrapper });
    await act(async () => { await result.current.handleReserveBook(1); });
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('calls api.post to /reservations/ with book_id', async () => {
    localStorage.setItem('access_token', 'token');
    api.post.mockResolvedValue({ data: {} });
    const { result } = renderHook(() => useReserveBook(), { wrapper });
    await act(async () => { await result.current.handleReserveBook(10); });
    expect(api.post).toHaveBeenCalledWith('reservations/', { book_id: 10 });
  });

  it('sets success message on success', async () => {
    localStorage.setItem('access_token', 'token');
    api.post.mockResolvedValue({ data: {} });
    const { result } = renderHook(() => useReserveBook(), { wrapper });
    await act(async () => { await result.current.handleReserveBook(1); });
    expect(result.current.reserveMessage).toEqual({
      variant: 'success',
      text: 'Đặt trước thành công! Vui lòng chờ thủ thư xác nhận.',
    });
  });

  it('sets error message from response on failure', async () => {
    localStorage.setItem('access_token', 'token');
    api.post.mockRejectedValue({ response: { data: { book_id: ['Sách đã hết'] } } });
    const { result } = renderHook(() => useReserveBook(), { wrapper });
    await act(async () => { await result.current.handleReserveBook(1); });
    expect(result.current.reserveMessage).toEqual({ variant: 'danger', text: 'Sách đã hết' });
  });
});