import React from 'react';

const Paginator = ({ currentPage, totalPages, onPageChange }) => {
  // Nếu chỉ có 1 trang hoặc không có dữ liệu thì không hiện thanh phân trang
  if (totalPages <= 1) return null;

  // --- LOGIC HIỂN THỊ TỐI ĐA 3 Ô TRANG ---
  // Mặc định, lấy 1 trang trước và 1 trang sau trang hiện tại
  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, currentPage + 1);

  // Điều chỉnh cho trường hợp đang ở trang ĐẦU TIÊN
  if (currentPage === 1) {
    endPage = Math.min(totalPages, 3);
  } 
  // Điều chỉnh cho trường hợp đang ở trang CUỐI CÙNG
  else if (currentPage === totalPages) {
    startPage = Math.max(1, totalPages - 2);
  }

  // Đổ dải số vào mảng
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav aria-label="Page navigation" className="mt-5 d-flex justify-content-center">
      <ul className="pagination shadow-sm">
        {/* Nút Previous */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button 
            className="page-link" 
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <span aria-hidden="true">&laquo;</span>
          </button>
        </li>

        {/* Các dải nút số trang (Luôn <= 3 ô) */}
        {pageNumbers.map((number) => (
          <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
            <button 
              className="page-link px-3" 
              onClick={() => onPageChange(number)}
            >
              {number}
            </button>
          </li>
        ))}

        {/* Nút Next */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button 
            className="page-link" 
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <span aria-hidden="true">&raquo;</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Paginator;