import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SearchBar from '../SearchBar';
import api from '../../../api/axios';

vi.mock('../../../api/axios', () => ({ default: { get: vi.fn() } }));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('SearchBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({
      data: { results: [{ category_id: 1, name: 'Fiction' }, { category_id: 2, name: 'Science' }] },
    });
  });

  const renderComponent = () => render(<MemoryRouter><SearchBar /></MemoryRouter>);

  it('loads categories and displays them in select', async () => {
    renderComponent();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('categories/'));
    const options = await screen.findAllByRole('option');
    expect(options).toHaveLength(3); // All, Fiction, Science
    expect(options[1]).toHaveTextContent('Fiction');
  });

  it('submits search with keyword and category', async () => {
    renderComponent();
    await screen.findByText('Fiction');
    fireEvent.change(screen.getByPlaceholderText('Nhập tên sách, tác giả hoặc từ khóa...'), { target: { value: 'Harry' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /tìm kiếm/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/search?title=Harry&category=2');
  });

  it('submits only keyword if category is all', async () => {
    renderComponent();
    await screen.findByText('Fiction');
    fireEvent.change(screen.getByPlaceholderText('Nhập tên sách, tác giả hoặc từ khóa...'), { target: { value: 'Test' } });
    fireEvent.click(screen.getByRole('button', { name: /tìm kiếm/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/search?title=Test');
  });
});