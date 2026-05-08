import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Paginator from '../Paginator';

const onPageChange = vi.fn();
beforeEach(() => vi.clearAllMocks());

describe('Paginator', () => {
  it('ẩn khi totalPages <= 1', () => {
    const { container } = render(<Paginator currentPage={1} totalPages={1} onPageChange={onPageChange} />);
    expect(container.innerHTML).toBe('');
  });

  it('hiển thị số trang và nút điều hướng', () => {
    render(<Paginator currentPage={2} totalPages={5} onPageChange={onPageChange} />);
    // Có Prev, Next, một vài số trang
    expect(screen.getByText('‹')).toBeInTheDocument();
    expect(screen.getByText('›')).toBeInTheDocument();
    // Phải có ít nhất một nút số
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('vô hiệu hóa Prev ở trang đầu, Next ở trang cuối', () => {
    const { rerender } = render(<Paginator currentPage={1} totalPages={3} onPageChange={onPageChange} />);
    expect(screen.getByText('‹').closest('li')).toHaveClass('disabled');

    rerender(<Paginator currentPage={3} totalPages={3} onPageChange={onPageChange} />);
    expect(screen.getByText('›').closest('li')).toHaveClass('disabled');
  });

  it('hiển thị First khi currentPage > 2, Last khi currentPage < totalPages - 1', () => {
    const { rerender } = render(<Paginator currentPage={1} totalPages={5} onPageChange={onPageChange} />);
    expect(screen.queryByText('«')).toBeNull();
    expect(screen.getByText('»')).toBeInTheDocument();

    rerender(<Paginator currentPage={4} totalPages={5} onPageChange={onPageChange} />);
    expect(screen.getByText('«')).toBeInTheDocument();
    expect(screen.queryByText('»')).toBeNull();
  });

  it('gọi callback khi click vào trang', () => {
    render(<Paginator currentPage={2} totalPages={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByText('3'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('gọi callback khi click Prev/Next', () => {
    render(<Paginator currentPage={2} totalPages={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByText('‹'));
    expect(onPageChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByText('›'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('gọi callback khi click First/Last', () => {
    render(<Paginator currentPage={3} totalPages={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByText('«'));
    expect(onPageChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByText('»'));
    expect(onPageChange).toHaveBeenCalledWith(5);
  });
});