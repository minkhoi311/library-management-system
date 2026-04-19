import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Badge, Button, Spinner } from 'react-bootstrap';

// 1. NHÚNG 2 HOOKS VÀO ĐÂY
import { useBorrowBook } from '../../hooks/useBorrowBook'; 
import { useReserveBook } from '../../hooks/useReserveBook'; 

const BookCard = ({ book }) => {
  // Lấy id sách (hỗ trợ cả 2 trường hợp tên key từ API)
  const bookId = book.book_id || book.id; 
  const isOutOfStock = book.avail_quantity !== undefined && book.avail_quantity <= 0;

  // 2. KHỞI TẠO HOOKS
  const { isBorrowing, borrowMessage, setBorrowMessage, handleRequestBorrow } = useBorrowBook();
  const { isReserving, reserveMessage, setReserveMessage, handleReserveBook } = useReserveBook();

  // 3. HIỂN THỊ ALERT ĐƠN GIẢN (Browser Alert)
  useEffect(() => {
    if (borrowMessage) {
      alert(borrowMessage.text); // Hiện popup thông báo
      setBorrowMessage(null);    // Xóa state để lần sau bấm không bị trùng
    }
  }, [borrowMessage, setBorrowMessage]);

  useEffect(() => {
    if (reserveMessage) {
      alert(reserveMessage.text);
      setReserveMessage(null);
    }
  }, [reserveMessage, setReserveMessage]);

  return (
    <Card className="h-100 border-0 shadow-sm modern-book-card">
      <div className="bg-light p-3 d-flex justify-content-center position-relative">
        <Card.Img 
          variant="top"
          src={book.book_cover || 'https://via.placeholder.com/150x220?text=No+Cover'} 
          className="rounded object-fit-cover shadow-sm" 
          alt={book.title} 
          style={{ height: '220px', width: '100%' }} 
        />

        {isOutOfStock && (
          <Badge bg="danger" className="position-absolute top-0 start-0 m-2 shadow-sm">
            Tạm hết
          </Badge>
        )}
      </div>
      
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h6" className="fw-bold text-dark text-truncate-2 mb-1" title={book.title}>
          {book.title}
        </Card.Title>
        
        <Card.Text className="small text-muted mb-3">
          {book.authors 
            ? (Array.isArray(book.authors) ? book.authors.join(', ') : book.authors) 
            : 'Đang cập nhật'}
        </Card.Text>
        
        <div className="mt-auto d-flex justify-content-center align-items-center">
          <Button 
            as={Link} 
            to={`/book/${bookId}`} 
            variant="outline-primary"
            size="sm"
            className="rounded-pill fw-medium px-3"
          >
            Thông tin
          </Button>
          
          {/* 4. CHUYỂN NÚT SANG ONCLICK GỌI API */}
          {isOutOfStock ? (
            <Button 
              variant="warning" 
              size="sm" 
              className="ms-2 rounded-pill fw-medium px-3 shadow-sm text-dark" 
              onClick={() => handleReserveBook(bookId)}
              disabled={isReserving}
            >
              {isReserving ? <Spinner size="sm" animation="border" /> : 'Đặt trước'}
            </Button>
          ) : (
            <Button 
              variant="primary"
              size="sm"
              className="ms-2 rounded-pill fw-medium px-3 shadow-sm"
              onClick={() => handleRequestBorrow(bookId)}
              disabled={isBorrowing}
            >
              {isBorrowing ? <Spinner size="sm" animation="border" /> : 'Đặt mượn'}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;