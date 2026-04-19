import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import api from '../api/axios';
import { Container, Row, Col, Card, Badge, Button, Spinner, Alert, Image } from 'react-bootstrap';

// IMPORT 2 CUSTOM HOOKS
import { useBorrowBook } from '../hooks/useBorrowBook'; 
import { useReserveBook } from '../hooks/useReserveBook'; 

export default function BookDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // NỐI 2 HOOKS VÀO ĐÂY (Không cần khai báo thêm useState nào khác cho thao tác mượn/đặt)
  const { isBorrowing, borrowMessage, setBorrowMessage, handleRequestBorrow } = useBorrowBook();
  const { isReserving, reserveMessage, setReserveMessage, handleReserveBook } = useReserveBook();

  // Gom thông báo chung để hiển thị lên Alert
  const activeMessage = borrowMessage || reserveMessage;
  const clearMessage = () => {
    if (borrowMessage) setBorrowMessage(null);
    if (reserveMessage) setReserveMessage(null);
  };

  useEffect(() => {
    api.get(`books/${id}/`)
      .then(response => setBook(response.data))
      .catch(error => console.error("Lỗi tải thông tin sách:", error))
      .finally(() => setLoading(false));
  }, [id]);

  // --- RENDER: ĐANG TẢI ---
  if (loading) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header />
        <Container className="flex-grow-1 d-flex justify-content-center align-items-center">
          <Spinner animation="border" variant="primary" />
        </Container>
        <Footer />
      </div>
    );
  }

  // --- RENDER: LỖI KHÔNG TÌM THẤY ---
  if (!book) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header />
        <Container className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
          <div className="fs-1 mb-3">📭</div>
          <h3 className="fw-bold">Không tìm thấy sách!</h3>
          <Button variant="primary" className="rounded-pill mt-2 px-4" onClick={() => navigate(-1)}>
            Quay lại
          </Button>
        </Container>
        <Footer />
      </div>
    );
  }

  // --- BIẾN PHỤ TRỢ ---
  const displayAuthors = Array.isArray(book.authors) ? book.authors.join(', ') : (book.authors || 'Đang cập nhật');
  const isOutOfStock = book.avail_quantity <= 0;

  // --- RENDER GIAO DIỆN CHÍNH ---
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <main className="flex-grow-1 py-4">
        <Container>
          
          <Button variant="link" onClick={() => navigate(-1)} className="text-decoration-none text-muted mb-4 px-0 hover-primary">
            <i className="fas fa-arrow-left me-2"></i> Quay lại
          </Button>

          {/* SỬ DỤNG BIẾN activeMessage và clearMessage Ở ĐÂY */}
          {activeMessage && (
            <Alert variant={activeMessage.variant} onClose={clearMessage} dismissible className="shadow-sm">
              {activeMessage.text}
            </Alert>
          )}

          <Card className="border-0 shadow-sm rounded-4 overflow-hidden p-4 p-md-5 bg-white">
            <Row className="g-5">
              
              {/* CỘT 1: ẢNH BÌA */}
              <Col md={4} lg={3} className="text-center position-relative">
                <Image 
                  src={book.book_cover || 'https://via.placeholder.com/300x450?text=Chưa+có+ảnh+bìa'} 
                  alt={book.title} 
                  fluid 
                  rounded 
                  className="shadow"
                  style={{ width: '100%', maxWidth: '280px', objectFit: 'cover' }}
                />
                {isOutOfStock && (
                  <div className="position-absolute top-0 start-50 translate-middle-x w-100 px-3 mt-3">
                    <Badge bg="danger" className="shadow fs-6 w-100 py-2">TẠM HẾT SÁCH</Badge>
                  </div>
                )}
              </Col>

              {/* CỘT 2: THÔNG TIN CHI TIẾT */}
              <Col md={8} lg={9} className="d-flex flex-column">
                <div className="mb-2">
                  <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 fw-medium mb-2">
                    {book.category_name || 'Đang cập nhật'}
                  </span>
                </div>
                
                <h2 className="fw-bold text-dark mb-1">{book.title}</h2>
                <h5 className="text-muted mb-4">Tác giả: <span className="text-dark fw-medium">{displayAuthors}</span></h5>
                
                <Row className="bg-light rounded-3 p-3 mb-4 mx-0">
                  <Col sm={6} md={4} className="mb-3 mb-md-0">
                    <p className="text-muted small mb-1"><i className="fas fa-barcode me-1"></i> Mã ISBN</p>
                    <p className="fw-medium text-dark mb-0">{book.isbn || 'N/A'}</p>
                  </Col>
                  <Col sm={6} md={4} className="mb-3 mb-md-0">
                    <p className="text-muted small mb-1"><i className="fas fa-calendar-alt me-1"></i> Năm xuất bản</p>
                    <p className="fw-medium text-dark mb-0">{book.published_year || 'N/A'}</p>
                  </Col>
                  <Col sm={6} md={4}>
                    <p className="text-muted small mb-1"><i className="fas fa-building me-1"></i> NXB</p>
                    <p className="fw-medium text-dark mb-0">{book.publisher || 'N/A'}</p>
                  </Col>
                </Row>

                <div className="mb-4">
                  <h6 className="fw-bold text-dark mb-3">Tình trạng kho sách:</h6>
                  <div className="d-flex align-items-center gap-4">
                    <div>
                      <span className="text-muted small d-block">Có sẵn để mượn</span>
                      <span className={`fs-4 fw-bold ${!isOutOfStock ? 'text-success' : 'text-danger'}`}>
                        {book.avail_quantity} <span className="fs-6 fw-normal text-muted">cuốn</span>
                      </span>
                    </div>
                    <div className="border-start ps-4">
                      <span className="text-muted small d-block">Tổng số lượng</span>
                      <span className="fs-5 fw-semibold text-dark">
                        {book.total_quantity} <span className="fs-6 fw-normal text-muted">cuốn</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* KHU VỰC NÚT BẤM ACTIONS */}
                <div className="mt-auto d-flex gap-3 pt-4 border-top">
                  {!isOutOfStock ? (
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="fw-bold rounded-pill px-5 shadow-sm"
                      // TRUYỀN ID VÀO VÀ SỬ DỤNG isBorrowing
                      onClick={() => handleRequestBorrow(id)}
                      disabled={isBorrowing}
                    >
                      {isBorrowing ? (
                        <><Spinner as="span" animation="border" size="sm" role="status" className="me-2"/> Đang xử lý...</>
                      ) : (
                        <><i className="fas fa-book-reader me-2"></i> ĐẶT MƯỢN SÁCH</>
                      )}
                    </Button>
                  ) : (
                    <Button 
                      variant="warning" 
                      size="lg" 
                      className="fw-bold rounded-pill px-5 shadow-sm text-dark"
                      // TRUYỀN ID VÀO VÀ SỬ DỤNG isReserving
                      onClick={() => handleReserveBook(id)}
                      disabled={isReserving}
                    >
                      {isReserving ? (
                        <><Spinner as="span" animation="border" size="sm" role="status" className="me-2"/> Đang xử lý...</>
                      ) : (
                        <><i className="fas fa-bell me-2"></i> ĐẶT TRƯỚC SÁCH</>
                      )}
                    </Button>
                  )}
                </div>
                
                {isOutOfStock && (
                  <p className="text-muted small mt-2">
                    <i className="fas fa-info-circle me-1"></i> Sách hiện đã hết. Bạn có thể đặt trước, hệ thống sẽ giữ sách cho bạn ngay khi có người trả.
                  </p>
                )}

              </Col>
            </Row>
          </Card>
        </Container>
      </main>

      <Footer />
      <style>{`.hover-primary:hover { color: #0d6efd !important; transition: color 0.2s; }`}</style>
    </div>
  );
}