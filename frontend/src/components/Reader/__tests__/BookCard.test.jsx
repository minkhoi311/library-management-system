import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookCard from '../BookCard';

// Mock hai hooks
const mockHandleRequestBorrow = vi.fn();
const mockHandleReserveBook = vi.fn();

vi.mock('../../../hooks/useBorrowBook', () => ({
  useBorrowBook: () => ({
    isBorrowing: false,
    borrowMessage: null,
    setBorrowMessage: vi.fn(),
    handleRequestBorrow: mockHandleRequestBorrow,
  }),
}));

vi.mock('../../../hooks/useReserveBook', () => ({
  useReserveBook: () => ({
    isReserving: false,
    reserveMessage: null,
    setReserveMessage: vi.fn(),
    handleReserveBook: mockHandleReserveBook,
  }),
}));

describe('BookCard', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders book info and Thông tin link', () => {
    const book = { book_id: 1, title: 'Test Book', authors: 'Author One', avail_quantity: 5, book_cover: 'http://cover.png' };
    render(<MemoryRouter><BookCard book={book} /></MemoryRouter>);
    expect(screen.getByText('Test Book')).toBeInTheDocument();
    expect(screen.getByText('Author One')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /thông tin/i })).toHaveAttribute('href', '/book/1');
  });

  it('shows Đặt mượn when available and calls handleRequestBorrow', () => {
    const book = { book_id: 2, title: 'Available', avail_quantity: 3 };
    render(<MemoryRouter><BookCard book={book} /></MemoryRouter>);
    const btn = screen.getByRole('button', { name: /đặt mượn/i });
    fireEvent.click(btn);
    expect(mockHandleRequestBorrow).toHaveBeenCalledWith(2);
  });

  it('shows Đặt trước when out of stock and calls handleReserveBook', () => {
    const book = { book_id: 3, title: 'Out', avail_quantity: 0 };
    render(<MemoryRouter><BookCard book={book} /></MemoryRouter>);
    const btn = screen.getByRole('button', { name: /đặt trước/i });
    fireEvent.click(btn);
    expect(mockHandleReserveBook).toHaveBeenCalledWith(3);
  });

  it('shows Tạm hết badge when out of stock', () => {
    const book = { book_id: 4, title: 'Out', avail_quantity: 0 };
    render(<MemoryRouter><BookCard book={book} /></MemoryRouter>);
    expect(screen.getByText('Tạm hết')).toBeInTheDocument();
  });

  it('renders authors as joined string if array', () => {
    const book = { book_id: 5, title: 'Multi', authors: ['Alice', 'Bob'] };
    render(<MemoryRouter><BookCard book={book} /></MemoryRouter>);
    expect(screen.getByText('Alice, Bob')).toBeInTheDocument();
  });
});