import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Container, Row, Col, Card, Button, Badge, Image } from 'react-bootstrap';

// Import Component Form vừa tạo
import ProfileForm from '../components/Auth/ProfileForm';

export default function ReaderProfile() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);

  useEffect(() => {
    api.get('borrow-records/')
      .then(response => {
        const records = response.data.results || response.data;
        const activeBooks = Array.isArray(records) 
          ? records.filter(item => ['UNBORROW', 'BORROWED', 'OVERDUE'].includes(item.status))
          : [];
        setBorrowedBooks(activeBooks);
      })
      .catch(error => console.error("Lỗi lấy danh sách sách:", error));
  }, []);

  const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString('vi-VN') : '';
  const renderAuthors = (authorsData) => Array.isArray(authorsData) ? authorsData.join(', ') : (authorsData || 'Đang cập nhật');

  return (
    <Container className="py-5 min-vh-100">
      
      <Button as={Link} to="/" variant="outline-secondary" size="sm" className="rounded-pill px-3 mb-3">Quay lại trang chủ</Button>

      <Row className="g-4">
        {/* CỘT TRÁI: NHÚNG COMPONENT PROFILE FORM */}
        <Col lg={5} xl={4}>
          <ProfileForm />
        </Col>

        {/* CỘT PHẢI: SÁCH ĐANG MƯỢN */}
        <Col lg={7} xl={8}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-dark m-0">📚 Sách đang mượn</h4>
          </div>

          {borrowedBooks.length > 0 ? (
            borrowedBooks.map((item) => (
              <Card key={item.record_id || item.id} className="border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                <Row className="g-0">
                  <Col md={3} className="position-relative bg-light d-flex align-items-center justify-content-center p-3">
                    <Image src={item.book?.book_cover || 'https://via.placeholder.com/150x200?text=Book+Cover'} fluid rounded className="shadow-sm" style={{ maxHeight: '140px', objectFit: 'cover' }} />
                    
                    {item.status === 'UNBORROW' || item.librarian === null ? (
                      <Badge bg="warning" text="dark" className="position-absolute top-0 start-0 m-2 shadow-sm">Đang chờ duyệt</Badge>
                    ) : item.status === 'OVERDUE' || item.is_overdue ? (
                      <Badge bg="danger" className="position-absolute top-0 start-0 m-2 shadow-sm">Đã quá hạn</Badge>
                    ) : (
                      <Badge bg="primary" className="position-absolute top-0 start-0 m-2 shadow-sm">Đang mượn</Badge>
                    )}
                  </Col>
                  
                  <Col md={9}>
                    <Card.Body className="p-4 h-100 d-flex flex-column justify-content-center">
                      <Card.Title className="fw-bold text-dark mb-2">{item.book?.title}</Card.Title>
                      <Card.Text className="text-muted small mb-2">Tác giả: <span className="text-dark fw-medium">{renderAuthors(item.book?.authors)}</span></Card.Text>
                      <Card.Text className="text-muted small mb-2">Ngày tạo đơn: <span className="text-dark fw-medium">{formatDate(item.borrow_date)}</span></Card.Text>
                      
                      <p className={`small mb-0 ${(item.status === 'OVERDUE' || item.is_overdue) ? 'text-danger fw-bold' : 'text-muted'}`}>
                        Hạn trả: {
                          (item.status === 'BORROWED' || item.status === 'OVERDUE') 
                            ? <span className={(item.status === 'OVERDUE' || item.is_overdue) ? '' : 'text-dark fw-medium'}>{formatDate(item.due_date)}</span> 
                            : <span className="fst-italic">Chờ nhận sách</span>
                        }
                      </p>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            ))
          ) : (
            <div className="text-center p-5 bg-white rounded-4 shadow-sm border-0">
              <div className="fs-1 mb-3 opacity-50">📖</div>
              <h6 className="fw-bold text-secondary">Bạn chưa mượn cuốn sách nào.</h6>
              <Button as={Link} to="/search" variant="primary" className="rounded-pill px-4 mt-2">Tra cứu sách</Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}