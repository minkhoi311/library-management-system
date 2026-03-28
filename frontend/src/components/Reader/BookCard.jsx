import React from 'react';

const BookCard = ({ book }) => {
  const isAvailable = book.status === 'available';

  return (
    <div className="card h-100 border-0 shadow-sm modern-book-card">
      <div className="bg-light p-3 d-flex justify-content-center position-relative">
        <img 
          src={book.cover || 'https://via.placeholder.com/300x400?text=No+Cover'} 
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
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className={`badge ${isAvailable ? 'bg-success' : 'bg-secondary'}`}>
            {isAvailable ? 'Có sẵn' : 'Đã mượn'}
          </span>
          <button className="btn btn-outline-primary btn-sm rounded-pill fw-medium">Chi tiết</button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;