import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CheckOut from '../CheckOut';
import api from '../../../api/axios';

vi.mock('../../../api/axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }));

describe('CheckOut', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({ data: { results: [], count: 0 } });
  });

  const renderComponent = () =>
    render(
      <MemoryRouter initialEntries={['/librarian/check-out']}>
        <CheckOut />
      </MemoryRouter>
    );

  it('renders heading and empty state', async () => {
    renderComponent();
    expect(screen.getByText(/THỦ THƯ - DUYỆT ĐƠN MƯỢN ONLINE/i)).toBeInTheDocument();
    await waitFor(() => expect(api.get).toHaveBeenCalled());
    expect(screen.getByText(/Chưa có đơn yêu cầu mượn sách online nào/)).toBeInTheDocument();
  });

  it('displays UNBORROW records and approves one', async () => {
    const mockRecords = [
      { record_id: 1, reader: 10, book: { book_id: 5, title: 'Book 1', avail_quantity: 3 }, borrow_date: new Date().toISOString(), status: 'UNBORROW' },
      { record_id: 2, reader: 11, book: { book_id: 6, title: 'Book 2', avail_quantity: 1 }, borrow_date: new Date().toISOString(), status: 'UNBORROW' },
    ];
    api.get.mockResolvedValue({ data: { results: mockRecords, count: 2 } });

    renderComponent();
    await waitFor(() => expect(screen.getByText('Book 1')).toBeInTheDocument());

    window.confirm = vi.fn(() => true);
    api.post.mockResolvedValue({ data: {} });

    const approveButtons = screen.getAllByRole('button', { name: /Duyệt & Giao sách/ });
    fireEvent.click(approveButtons[0]);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('borrow-records/out/', { reader_id: 10, book_id: 5 });
      expect(screen.getByText(/Duyệt đơn và giao sách thành công!/)).toBeInTheDocument();
    });
  });

  it('shows error message when checkout fails', async () => {
    api.get.mockResolvedValue({
      data: { results: [{ record_id: 3, reader: 12, book: { book_id: 7, title: 'Fail', avail_quantity: 0 }, borrow_date: new Date().toISOString(), status: 'UNBORROW' }], count: 1 },
    });
    renderComponent();
    await waitFor(() => expect(screen.getByText('Fail')).toBeInTheDocument());

    window.confirm = vi.fn(() => true);
    api.post.mockRejectedValue({ response: { data: { detail: 'Không đủ sách' } } });

    fireEvent.click(screen.getByRole('button', { name: /Duyệt & Giao sách/ }));
    expect(await screen.findByText('Không đủ sách')).toBeInTheDocument();
  });
});