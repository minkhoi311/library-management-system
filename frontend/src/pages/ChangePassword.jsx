import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';

export default function ChangePassword() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: ''
  });

  const [message, setMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // Tính năng ẩn/hiện mật khẩu

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    // 1. Validate Frontend: Kiểm tra mật khẩu mới và xác nhận phải khớp nhau
    if (formData.new_password !== formData.confirm_password) {
      setMessage({ type: 'danger', text: 'Mật khẩu xác nhận không trùng khớp!' });
      return;
    }

    setIsLoading(true);

    try {
      // 2. Gọi API Backend (Khớp với serializer ChangePasswordSerializer)
      const response = await api.patch('users/current-user/change-password/', {
        old_password: formData.old_password,
        new_password: formData.new_password
      });

      // 3. Xử lý thành công
      setMessage({ type: 'success', text: response.data.message || 'Thay đổi mật khẩu thành công!' });
      setFormData({ old_password: '', new_password: '', confirm_password: '' });
      
      // Tự động chuyển hướng về trang Profile sau 2 giây
      setTimeout(() => navigate('/profile'), 2000);

    } catch (error) {
      console.error("Lỗi đổi mật khẩu:", error);
      
      // 4. Bắt lỗi từ Backend (Sai mật khẩu cũ, độ dài < 3 ký tự, ...)
      let errText = 'Đổi mật khẩu thất bại. Vui lòng thử lại!';
      if (error.response?.data) {
        const errData = error.response.data;
        if (errData.old_password) errText = errData.old_password[0];
        else if (errData.new_password) errText = errData.new_password[0];
        else if (errData.non_field_errors) errText = errData.non_field_errors[0];
        else if (errData.detail) errText = errData.detail;
      }
      setMessage({ type: 'danger', text: errText });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="py-5 min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={6} xl={5}>
          
          <Button variant="link" as={Link} to="/profile" className="text-decoration-none text-muted mb-3 px-0">
            <i className="fas fa-arrow-left me-2"></i> Quay lại Hồ sơ
          </Button>

          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="p-4 p-md-5">
              <div className="text-center mb-4">
                <div className="bg-warning-subtle text-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                  <span className="fs-3">🔒</span>
                </div>
                <h4 className="fw-bold text-dark">Đổi Mật Khẩu</h4>
                <p className="text-muted small">Vui lòng nhập mật khẩu cũ và mật khẩu mới để bảo vệ tài khoản của bạn.</p>
              </div>

              {message.text && (
                <Alert variant={message.type} className="py-2 small fw-medium">
                  {message.text}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                {/* MẬT KHẨU CŨ */}
                <Form.Group className="mb-3 position-relative">
                  <Form.Label className="small fw-bold text-secondary">MẬT KHẨU HIỆN TẠI</Form.Label>
                  <Form.Control 
                    type={showPassword ? "text" : "password"} 
                    className="bg-light border-0 pe-5" 
                    name="old_password" 
                    value={formData.old_password} 
                    onChange={handleChange} 
                    required 
                  />
                </Form.Group>

                {/* MẬT KHẨU MỚI */}
                <Form.Group className="mb-3 position-relative">
                  <Form.Label className="small fw-bold text-secondary">MẬT KHẨU MỚI</Form.Label>
                  <Form.Control 
                    type={showPassword ? "text" : "password"} 
                    className="bg-light border-0 pe-5" 
                    name="new_password" 
                    value={formData.new_password} 
                    onChange={handleChange} 
                    required 
                  />
                </Form.Group>

                {/* XÁC NHẬN MẬT KHẨU MỚI */}
                <Form.Group className="mb-4 position-relative">
                  <Form.Label className="small fw-bold text-secondary">XÁC NHẬN MẬT KHẨU MỚI</Form.Label>
                  <Form.Control 
                    type={showPassword ? "text" : "password"} 
                    className="bg-light border-0 pe-5" 
                    name="confirm_password" 
                    value={formData.confirm_password} 
                    onChange={handleChange} 
                    required 
                  />
                </Form.Group>

                <Form.Group className="mb-4 text-end">
                  <Form.Check 
                    type="switch"
                    id="show-password-switch"
                    label="Hiển thị mật khẩu"
                    className="text-muted small d-inline-block"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                  />
                </Form.Group>

                <div className="d-grid mt-2">
                  <Button variant="primary" type="submit" className="fw-bold py-2 rounded-3 shadow-sm" disabled={isLoading}>
                    {isLoading ? (
                      <><Spinner as="span" animation="border" size="sm" className="me-2" /> Đang xử lý...</>
                    ) : (
                      'Lưu mật khẩu mới'
                    )}
                  </Button>
                </div>
              </Form>
              
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}