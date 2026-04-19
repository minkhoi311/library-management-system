import React from 'react';
import { Pagination } from 'react-bootstrap';

const Paginator = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  // 1. Tạo mảng tất cả số trang: [1, 2, 3, 4, 5, ...]
  const allPages = [...Array(totalPages)].map((_, i) => i + 1);

  // 2. Tính toán vị trí bắt đầu để cắt (slice) lấy 3 nút
  // Giữ cho trang hiện tại nằm ở giữa nếu có thể
  let start = Math.max(0, currentPage - 2); 
  let end = start + 3;

  // Điều chỉnh nếu đang ở cuối danh sách trang
  if (end > totalPages) {
    end = totalPages;
    start = Math.max(0, end - 3);
  }

  const visiblePages = allPages.slice(start, end);

  return (
    <div className="mt-5 d-flex justify-content-center">
      <Pagination className="shadow-sm">
        
        {/* Về trang đầu (Tùy chọn - giúp người dùng quay lại nhanh) */}
        {currentPage > 2 && <Pagination.First onClick={() => onPageChange(1)} />}

        <Pagination.Prev 
          onClick={() => onPageChange(currentPage - 1)} 
          disabled={currentPage === 1} 
        />

        {/* Chỉ lặp qua mảng đã được cắt (tối đa 3 phần tử) */}
        {visiblePages.map((page) => (
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Pagination.Item>
        ))}

        <Pagination.Next 
          onClick={() => onPageChange(currentPage + 1)} 
          disabled={currentPage === totalPages} 
        />

        {/* Đến trang cuối (Tùy chọn) */}
        {currentPage < totalPages - 1 && <Pagination.Last onClick={() => onPageChange(totalPages)} />}
        
      </Pagination>
    </div>
  );
};

export default Paginator;