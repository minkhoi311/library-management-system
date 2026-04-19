import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Container, Row, Col, Card, Form, Button, Alert, Badge, Image, ListGroup } from 'react-bootstrap';

export default function ReaderProfile() {
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    full_name: user?.full_name || '', 
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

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

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatarFile(file);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const submitData = new FormData();
    submitData.append('full_name', formData.full_name);
    submitData.append('phone', formData.phone);
    submitData.append('address', formData.address);
    if (avatarFile) submitData.append('avatar', avatarFile);

    try {
      const response = await api.patch('users/current-user/', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      const updatedUser = { ...user, ...formData, avatar: response.data.avatar };
      login(updatedUser, localStorage.getItem('access_token')); 
      
      setMessage({ type: 'success', text: 'Cập nhật thông tin thành công!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error(error);
      const errText = error.response?.data?.phone ? error.response.data.phone[0] : 'Cập nhật thất bại. Vui lòng thử lại!';
      setMessage({ type: 'danger', text: errText });
    }
  };

  const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString('vi-VN') : '';
  const renderAuthors = (authorsData) => Array.isArray(authorsData) ? authorsData.join(', ') : (authorsData || 'Đang cập nhật');

  return (
    <Container className="py-5 min-vh-100">
      
      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible 
               className="position-fixed end-0 me-4 shadow" style={{ top: '80px', zIndex: 9999, minWidth: '250px' }}>
          {message.text}
        </Alert>
      )}

      <Row className="g-4">
        {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
        <Col lg={5} xl={4}>
          <Card className="border-0 shadow-sm rounded-4 mb-4">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <div className="position-relative d-inline-block">
                  <Image src={avatarFile ? URL.createObjectURL(avatarFile) : (user.avatar || `https://ui-avatars.com/api/?name=U&background=0D8ABC&color=fff&size=150`)}
                         roundedCircle className="border border-3 border-white shadow-sm mb-3"
                         style={{ width: '110px', height: '110px', objectFit: 'cover' }} />
                  <label className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 border border-2 border-white d-flex align-items-center justify-content-center mb-3 me-2"
                         style={{ width: '32px', height: '32px', cursor: 'pointer' }}>
                    <i className="fas fa-camera text-white" style={{ fontSize: '0.8rem' }}></i>
                    <Form.Control type="file" className="d-none" accept="image/*" onChange={handleAvatarChange} />
                  </label>
                </div>
                <h5 className="fw-bold mb-1">{formData.full_name || user?.username}</h5>
                <p className="text-muted small">Độc giả Thư Viện XYZ</p>
              </div>

              <Form onSubmit={handleUpdateProfile}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-secondary">HỌ VÀ TÊN</Form.Label>
                  <Form.Control className="bg-light border-0" name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Nhập họ và tên..." />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-secondary">EMAIL (Không thể đổi)</Form.Label>
                  <Form.Control className="bg-light border-0 text-muted" value={user?.email || ''} readOnly />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-secondary">ĐỊA CHỈ</Form.Label>
                  <Form.Control className="bg-light border-0" name="address" value={formData.address} onChange={handleChange} placeholder="Nhập địa chỉ..." />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-secondary">SỐ ĐIỆN THOẠI</Form.Label>
                  <Form.Control type="tel" className="bg-light border-0" name="phone" value={formData.phone} onChange={handleChange} placeholder="Nhập số điện thoại..." />
                </Form.Group>

                <div className="d-grid mt-4">
                  <Button variant="primary" type="submit" className="fw-bold py-2 rounded-3 shadow-sm">Lưu thay đổi</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
            <ListGroup variant="flush" className="p-2">
              <ListGroup.Item action as={Link} to="/change-password" className="border-0 rounded-3 p-3 d-flex align-items-center mb-1">
                <div className="text-warning rounded-3 me-3 fs-5">🔒</div>
                <div className="flex-grow-1">
                  <h6 className="mb-0 fw-semibold text-dark">Đổi mật khẩu</h6>
                  <small className="text-muted">Bảo vệ tài khoản</small>
                </div>
                <span className="text-muted small">➜</span>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        {/* CỘT PHẢI: SÁCH ĐANG MƯỢN */}
        <Col lg={7} xl={8}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-dark m-0">📚 Sách đang mượn</h4>
            <Button as={Link} to="/borrow-history" variant="outline-secondary" size="sm" className="rounded-pill px-3">Xem lịch sử ➜</Button>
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