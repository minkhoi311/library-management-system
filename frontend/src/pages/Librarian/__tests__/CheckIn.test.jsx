import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CheckIn from '../CheckIn';
import api from '../../../api/axios';

vi.mock('../../../api/axios', () => ({ default: { get: vi.fn(), put: vi.fn() } }));

describe('CheckIn', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({ data: { fine_per_day: 5000 } }); // mặc định cho rules
  });

  const renderComponent = () => render(<MemoryRouter><CheckIn /></MemoryRouter>);

  it('renders heading and input field', async () => {
    renderComponent();
    expect(screen.getByText(/Thu Hồi & Nhập Kho Sách/i)).toBeInTheDocument();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('rules/'));
  });

  it('searches a record and displays info', async () => {
    renderComponent();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('rules/'));

    const mockRecord = {
      record_id: 5,
      reader: 1,
      reader_name: 'Nguyen Van A',
      book: { book_id: 10, title: 'Great Gatsby', avail_quantity: 2 },
      status: 'BORROWED',
      due_date: new Date(Date.now() + 86400000).toISOString(),
    };
    api.get.mockResolvedValueOnce({ data: mockRecord });

    fireEvent.change(screen.getByPlaceholderText('Ví dụ: 8'), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button', { name: 'TÌM' }));

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith('borrow-records/5/');
      expect(screen.getByText('Great Gatsby')).toBeInTheDocument();
      expect(screen.getByText(/Nguyen Van A/)).toBeInTheDocument();
    });
  });

  it('shows warning for already returned record', async () => {
    renderComponent();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('rules/'));
    api.get.mockResolvedValueOnce({ data: { record_id: 2, status: 'RETURNED', book: { book_id: 2, title: 'Old' }, reader_name: 'Someone' } });
    fireEvent.change(screen.getByPlaceholderText('Ví dụ: 8'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'TÌM' }));
    expect(await screen.findByText(/Phiếu mượn này đã được hoàn trả trước đó/)).toBeInTheDocument();
  });

  it('calculates fine for overdue and submits return', async () => {
    renderComponent();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('rules/'));

    const pastDue = new Date(Date.now() - 3 * 86400000).toISOString();
    api.get.mockResolvedValueOnce({
      data: {
        record_id: 3,
        reader: 2,
        reader_name: 'Tran Thi B',
        book: { book_id: 11, title: '1984', avail_quantity: 5 },
        status: 'BORROWED',
        due_date: pastDue,
      },
    });

    fireEvent.change(screen.getByPlaceholderText('Ví dụ: 8'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'TÌM' }));

    await waitFor(() => expect(screen.getByDisplayValue('15.000')).toBeInTheDocument());

    api.put.mockResolvedValue({ data: {} });
    fireEvent.click(screen.getByRole('button', { name: /XÁC NHẬN NHẬP KHO/i }));

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith('borrow-records/3/in/', { condition: 'GOOD' });
      expect(screen.getByText(/TRẢ SÁCH THÀNH CÔNG!/i)).toBeInTheDocument();
      expect(screen.getByText(/Phạt trễ hạn: 15\.000đ/)).toBeInTheDocument();
    });
  });
});