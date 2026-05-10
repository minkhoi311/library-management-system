import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useBorrowBook } from '../useBorrowBook';
import api from '../../api/axios';
import { waitFor } from '@testing-library/react';

vi.mock('../../api/axios', () => ({ default: { post: vi.fn() } }));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('useBorrowBook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const wrapper = ({ children }) => <MemoryRouter>{children}</MemoryRouter>;

  it('redirects to login if no access_token', async () => {
    const { result } = renderHook(() => useBorrowBook(), { wrapper });
    await act(async () => { await result.current.handleRequestBorrow(1); });
    expect(mockNavigate).toHaveBeenCalledWith('/login');
    expect(api.post).not.toHaveBeenCalled();
  });

  it('calls API with correct book_id when token exists', async () => {
    localStorage.setItem('access_token', 'fake-token');
    api.post.mockResolvedValue({ data: {} });
    const { result } = renderHook(() => useBorrowBook(), { wrapper });
    await act(async () => { await result.current.handleRequestBorrow(5); });
    expect(api.post).toHaveBeenCalledWith('borrow-records/request_borrow/', { book_id: 5 });
  });

  it('sets borrowMessage success on API success', async () => {
    localStorage.setItem('access_token', 'fake-token');
    api.post.mockResolvedValue({ data: {} });
    const { result } = renderHook(() => useBorrowBook(), { wrapper });
    await act(async () => { await result.current.handleRequestBorrow(2); });
    expect(result.current.borrowMessage).toEqual({
      variant: 'success',
      text: 'Gửi yêu cầu mượn thành công! Vui lòng chờ thủ thư xác nhận.',
    });
  });

  it('sets borrowMessage danger on API error', async () => {
    localStorage.setItem('access_token', 'fake-token');
    const errorMsg = 'Bạn đang có đơn mượn cuốn sách này rồi.';
    api.post.mockRejectedValue({ response: { data: { book_id: [errorMsg] } } });
    const { result } = renderHook(() => useBorrowBook(), { wrapper });
    await act(async () => { await result.current.handleRequestBorrow(3); });
    expect(result.current.borrowMessage).toEqual({ variant: 'danger', text: errorMsg });
  });

  it('toggles isBorrowing state', async () => {
  localStorage.setItem('access_token', 'token');
  let resolvePromise;
  api.post.mockImplementation(() => new Promise((resolve) => { resolvePromise = resolve; }));
  const { result } = renderHook(() => useBorrowBook(), { wrapper });
  act(() => {
    result.current.handleRequestBorrow(6);
  });
  expect(result.current.isBorrowing).toBe(true);
  act(() => resolvePromise({ data: {} }));
  await waitFor(() => expect(result.current.isBorrowing).toBe(false));
});
});