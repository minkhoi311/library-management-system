import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import api from '../api/axios'; 

import { Container, Row, Col, Card, Form, Button, Alert, Image, Spinner } from 'react-bootstrap';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);
    
    const data = new URLSearchParams();
    data.append('grant_type', 'password');
    data.append('username', username);
    data.append('password', password);
    data.append('client_id', 'tjNGztWsDC24CnZb3RyjlE3YZ5lxkCFZPNdMcmz6'); 
    data.append('client_secret', 'kcnZwseWpnxBVzvLI2Ey732YLyUxZmfPbnA4V4ukiMpt0GBt7KpHVK3nddsM9pgG9OSBxT1NopuhCLBWjJmugbV0qGI1WU2FoZRafUDfIDvZ8fEQ4Mesalhk2rWoXHVx'); 

    try {
      const response = await api.post('o/token/', data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      const { access_token } = response.data;
      
      const userResponse = await api.get('users/current-user/', {
          headers: { 'Authorization': `Bearer ${access_token}` }
      });

      const user = userResponse.data;
      
      login(user, access_token);
      
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'LIBRARIAN') {
        navigate('/librarian');
      } else {
        navigate('/'); 
      }

    } catch (err) {
      console.error(err);
      if (err.response?.data?.error_description) {
        if (err.response.data.error_description === 'Invalid credentials given.') {
            setErrorMsg('Tên đăng nhập hoặc mật khẩu không đúng!');
        } else {
            setErrorMsg(err.response.data.error_description);
        }
      } else {
        setErrorMsg('Đăng nhập thất bại. Vui lòng kiểm tra lại!');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <Card className="border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <Row className="g-0">
          
          {/* CỘT TRÁI: Hình ảnh minh họa */}
          <Col md={6} className="d-none d-md-flex flex-column align-items-center justify-content-center p-5 position-relative" style={{ backgroundColor: '#f0f4f8' }}>
            <div className="position-absolute top-0 start-0 m-4 fw-bold fs-4 text-primary d-flex align-items-center">
              <span className="fs-2 me-2">📚</span> XYZ
            </div>

            <Image 
              src="https://res.cloudinary.com/desvczltb/image/upload/v1764775625/Hello-rafiki_u33kor.svg"
              alt="Login Illustration"
              fluid 
              style={{ maxHeight: '300px' }} 
            />
          </Col>

          {/* CỘT PHẢI: Form đăng nhập */}
          <Col md={6} className="bg-white p-5">
            <div className="mb-4">
              <h2 className="fw-bold text-primary">Chào mừng quay trở lại!</h2>
              <p className="text-muted small">Tra cứu, mượn sách và quản lý tài liệu nhanh chóng.</p>
            </div>

            {/* DÙNG COMPONENT ALERT CỦA BOOTSTRAP */}
            {errorMsg && (
              <Alert variant="danger" className="py-2 fw-medium small">
                {errorMsg}
              </Alert>
            )}

            <Form onSubmit={handleLogin}>

              {/* TÊN ĐĂNG NHẬP */}
              <Form.Group className="mb-3" controlId="formUsername">
                <Form.Control 
                  size="lg"
                  type="text" 
                  className="bg-light fs-6 border-0" 
                  placeholder="Tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required 
                />
              </Form.Group>

              {/* MẬT KHẨU */}
              <Form.Group className="mb-3 position-relative" controlId="formPassword">
                <Form.Control 
                  size="lg"
                  type={showPassword ? "text" : "password"} 
                  className="bg-light fs-6 border-0 pe-5" 
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <span 
                  className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                  style={{ cursor: 'pointer', fontSize: '1.2rem', userSelect: 'none' }} 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </Form.Group>

              {/* GHI NHỚ TÔI & QUÊN MẬT KHẨU */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Group controlId="rememberMe">
                  <Form.Check 
                    type="checkbox" 
                    label="Ghi nhớ tôi" 
                    className="text-secondary small" 
                  />
                </Form.Group>
                
                <Link className="text-decoration-none text-primary fw-bold small" to="/forgot-password">
                  Quên mật khẩu?
                </Link>
              </div>

              {/* NÚT SUBMIT TÍCH HỢP SPINNER */}
              <Button 
                variant="primary" 
                type="submit" 
                className="w-100 py-2 fs-6 fw-bold rounded-3" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                    Đang xử lý...
                  </>
                ) : (
                  'Đăng nhập'
                )}
              </Button>

              {/* ĐĂNG KÝ */}
              <div className="text-center mt-4 small text-secondary"> 
                Bạn chưa có thẻ thư viện?{' '}
                <Link to="/register" className="text-primary text-decoration-none fw-bold">
                  Đăng ký ngay
                </Link>
              </div>
              
            </Form>
          </Col>

        </Row>
      </Card>
    </Container>
  );
}