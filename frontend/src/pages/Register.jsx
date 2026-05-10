import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios'; 
import { Container, Row, Col, Card, Form, Button, Alert, Image, Spinner } from 'react-bootstrap';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '', username: '', password: '', confirmPassword: '' 
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không trùng khớp!');
      return;
    }

    setIsLoading(true);

    try {
      await api.post('auth/register/', {
        email: formData.email,
        username: formData.username,
        password: formData.password,
        role: 'READER' 
      });

      alert('Đăng ký thẻ thư viện thành công! Vui lòng đăng nhập.');
      navigate('/login');
    } catch (err) {
      console.error("Lỗi đăng ký:", err);
      if (err.response?.data) {
        const backendError = err.response.data;
        const firstErrorKey = Object.keys(backendError)[0];
        setErrorMsg(`${firstErrorKey}: ${backendError[firstErrorKey]}`);
      } else {
        setErrorMsg('Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <Card className="border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <Row className="g-0">
          
          <Col md={6} className="d-none d-md-flex flex-column align-items-center justify-content-center p-5 position-relative" style={{ backgroundColor: '#f0f4f8' }}>
            <div className="position-absolute top-0 start-0 m-4 fw-bold fs-4 text-primary d-flex align-items-center">
              <span className="fs-2 me-2">📚</span> XYZ
            </div>
            <Image src="https://res.cloudinary.com/desvczltb/image/upload/v1764814990/Live_collaboration-cuate_pptsvl.svg" alt="Register Illustration" fluid style={{ maxHeight: '300px' }} />
          </Col>

          <Col md={6} className="bg-white p-5">
            <div className="mb-4">
              <h2 className="fw-bold text-primary">Mở thẻ thư viện ngay!</h2>
              <p className="text-muted small">Khám phá hàng ngàn cuốn sách, tài liệu học tập và nghiên cứu tại Thư Viện XYZ.</p>
            </div>

            {errorMsg && <Alert variant="danger" className="py-2">{errorMsg}</Alert>}

            <Form onSubmit={handleRegister}>
              <Form.Group className="mb-3">
                <Form.Control size="lg" type="email" className="bg-light fs-6 border-0" placeholder="Email" name="email" value={formData.email} onChange={handleChange} required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control size="lg" type="text" className="bg-light fs-6 border-0" placeholder="Tên đăng nhập (Username)" name="username" value={formData.username} onChange={handleChange} required />
              </Form.Group>

              <Row className="mb-4">
                <Col md={6} className="mb-3 mb-md-0 position-relative">
                  <Form.Control size="lg" type={showPass1 ? "text" : "password"} className="bg-light fs-6 border-0 pe-5" placeholder="Mật khẩu" name="password" value={formData.password} onChange={handleChange} required />
                  <span className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary" style={{ cursor: 'pointer', fontSize: '1.1rem', userSelect: 'none' }} onClick={() => setShowPass1(!showPass1)}>
                    {showPass1 ? '🙈' : '👁️'}
                  </span>
                </Col>

                <Col md={6} className="position-relative">
                  <Form.Control size="lg" type={showPass2 ? "text" : "password"} className="bg-light fs-6 border-0 pe-5" placeholder="Xác nhận mật khẩu" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                  <span className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary" style={{ cursor: 'pointer', fontSize: '1.1rem', userSelect: 'none' }} onClick={() => setShowPass2(!showPass2)}>
                    {showPass2 ? '🙈' : '👁️'}
                  </span>
                </Col>
              </Row>

              <Button variant="primary" type="submit" className="w-100 py-2 fs-6 fw-bold rounded-3" disabled={isLoading}>
                {isLoading ? <><Spinner as="span" animation="border" size="sm" className="me-2"/> Đang xử lý...</> : 'Đăng ký'}
              </Button>

              <div className="text-center mt-4 small text-secondary"> 
                Bạn đã có tài khoản? <Link to="/login" className="text-primary text-decoration-none fw-bold">Đăng nhập tại đây.</Link>
              </div>
            </Form>
          </Col>
          
        </Row>
      </Card>
    </Container>
  );
}