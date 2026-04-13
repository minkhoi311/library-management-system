import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  // Lấy ID sách (ưu tiên book_id từ API database của bạn)
  const bookId = book.book_id || book.id; 
  
  // Kiểm tra tình trạng sách (Nếu API trả về avail_quantity)
  const isOutOfStock = book.avail_quantity !== undefined && book.avail_quantity <= 0;

  return (
    <div className="card h-100 border-0 shadow-sm modern-book-card">
      <div className="bg-light p-3 d-flex justify-content-center position-relative">
        <img 
          src={book.book_cover || 'https://via.placeholder.com/150x220?text=No+Cover'} 
          className="rounded object-fit-cover shadow-sm" 
          alt={book.title} 
          style={{ height: '220px', width: '100%' }} 
        />
        {/* Hiển thị nhãn nếu hết sách */}
        {isOutOfStock && (
          <span className="badge bg-danger position-absolute top-0 start-0 m-2 shadow-sm">
            Tạm hết
          </span>
        )}
      </div>
      
      <div className="card-body d-flex flex-column">
        <h6 className="card-title fw-bold text-dark text-truncate-2 mb-1" title={book.title}>
          {book.title}
        </h6>
        
        {/* Xử lý hiển thị tên tác giả (vì API của bạn trả về mảng authors hoặc chuỗi) */}
        <p className="small text-muted mb-3">
          {book.authors 
            ? (Array.isArray(book.authors) ? book.authors.join(', ') : book.authors) 
            : book.author || 'Đang cập nhật'}
        </p>
        
        <div className="mt-auto d-flex justify-content-center align-items-center">
          <Link 
            to={`/book/${bookId}`} 
            className="btn btn-outline-primary btn-sm rounded-pill fw-medium px-3"
          >
            Thông tin
          </Link>
          
          {/* Nút Đặt sách / Mượn sách */}
          {isOutOfStock ? (
            <button className="ms-2 btn btn-secondary btn-sm rounded-pill fw-medium px-3" disabled>
              Hết sách
            </button>
          ) : (
            <Link 
              to={`/borrow/${bookId}`} 
              className="ms-2 btn btn-primary btn-sm rounded-pill fw-medium px-3 shadow-sm"
            >
              Đặt mượn
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;