import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  const bookId = book.book_id;

  return (
    <div className="card h-100 border-0 shadow-sm modern-book-card">
      <div className="bg-light p-3 d-flex justify-content-center position-relative">
        <img 
          src={book.book_cover || null} 
          className="rounded object-fit-cover shadow-sm" 
          alt={book.title} 
          style={{ height: '220px', width: '100%' }} 
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title fw-bold text-dark text-truncate-2 mb-1" title={book.title}>
          {book.title}
        </h6>
        <p className="small text-muted mb-3">{book.author}</p>
        <div className="mt-auto d-flex justify-content-center align-items-center">
          <Link 
            to={`/book/${bookId}`} 
            className="btn btn-outline-primary btn-sm rounded-pill fw-medium"
          >
            Thông tin
          </Link>
          <button className="ms-2 btn btn-danger btn-sm rounded-pill fw-medium px-3">Đặt sách</button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;