import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios'; 

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '' 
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

    // Kiểm tra mật khẩu khớp nhau ở Frontend trước khi gọi API
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không trùng khớp!');
      return;
    }

    setIsLoading(true);

    try {
      // ĐÃ SỬA: Gọi đúng API Đăng ký của Backend
      const response = await api.post('auth/register/', {
        email: formData.email,
        username: formData.username,
        password: formData.password,
        role: 'READER' 
      });

      console.log("Đăng ký thành công:", response.data);
      alert('Đăng ký thẻ thư viện thành công! Vui lòng đăng nhập.');
      navigate('/login');

    } catch (err) {
      console.error("Lỗi đăng ký:", err);
      if (err.response?.data) {
        const backendError = err.response.data;
        const firstErrorKey = Object.keys(backendError)[0];
        // Trả về lỗi trực tiếp từ backend (VD: password quá ngắn, email đã tồn tại...)
        setErrorMsg(`${firstErrorKey}: ${backendError[firstErrorKey]}`);
      } else {
        setErrorMsg('Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <div className="row g-0">
          
          <div className="col-md-6 d-none d-md-flex flex-column align-items-center justify-content-center p-5 position-relative" style={{ backgroundColor: '#f0f4f8' }}>
            <div className="position-absolute top-0 start-0 m-4 fw-bold fs-4 text-primary d-flex align-items-center">
              <span className="fs-2 me-2">📚</span> XYZ
            </div>
            <img 
              src="https://res.cloudinary.com/desvczltb/image/upload/v1764814990/Live_collaboration-cuate_pptsvl.svg"
              alt="Register Illustration"
              className="img-fluid" 
              style={{ maxHeight: '300px' }} 
            />
          </div>

          <div className="col-md-6 bg-white p-5">
            <div className="mb-4">
              <h2 className="fw-bold text-primary">Mở thẻ thư viện ngay!</h2>
              <p className="text-muted small">Khám phá hàng ngàn cuốn sách, tài liệu học tập và nghiên cứu tại Thư Viện XYZ.</p>
            </div>

            {errorMsg && (
              <div className="alert alert-danger py-2">{errorMsg}</div>
            )}

            <form onSubmit={handleRegister}>
              {/* Email */}
              <div className="mb-3">
                <input 
                  type="email" 
                  className="form-control form-control-lg bg-light fs-6 border-0" 
                  placeholder="Email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Username */}
              <div className="mb-3">
                <input 
                  type="text" 
                  className="form-control form-control-lg bg-light fs-6 border-0" 
                  placeholder="Tên đăng nhập (Username)" 
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required 
                />
              </div>

              {/* Mật khẩu & Xác nhận mật khẩu trên cùng 1 hàng */}
              <div className="row mb-4">
                {/* Mật khẩu */}
                <div className="col-md-6 mb-3 mb-md-0 position-relative">
                  <input 
                    type={showPass1 ? "text" : "password"} 
                    className="form-control form-control-lg bg-light fs-6 border-0 pe-5" 
                    placeholder="Mật khẩu" 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required 
                  />
                  <span 
                    className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                    style={{ cursor: 'pointer', fontSize: '1.1rem', userSelect: 'none' }} 
                    onClick={() => setShowPass1(!showPass1)}
                  >
                    {showPass1 ? '🙈' : '👁️'}
                  </span>
                </div>

                {/* Xác nhận mật khẩu */}
                <div className="col-md-6 position-relative">
                  <input 
                    type={showPass2 ? "text" : "password"} 
                    className="form-control form-control-lg bg-light fs-6 border-0 pe-5" 
                    placeholder="Xác nhận mật khẩu" 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required 
                  />
                  <span 
                    className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                    style={{ cursor: 'pointer', fontSize: '1.1rem', userSelect: 'none' }} 
                    onClick={() => setShowPass2(!showPass2)}
                  >
                    {showPass2 ? '🙈' : '👁️'}
                  </span>
                </div>
              </div>

              {/* Nút Submit */}
              <button type="submit" className="btn btn-primary w-100 py-2 fs-6 fw-bold rounded-3" disabled={isLoading}>
                {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
              </button>

              {/* Link Đăng nhập */}
              <div className="text-center mt-4 small text-secondary"> 
                Bạn đã có tài khoản?{' '}
                <Link to="/login" className="text-primary text-decoration-none fw-bold">
                  Đăng nhập tại đây.
                </Link>
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}