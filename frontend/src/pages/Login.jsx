import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import api from '../api/axios'; 

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const navigate = useNavigate();
  const { login } = useAuth(); // Lấy hàm login từ Context

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    try {
      // Gọi API đăng nhập thực tế
      const response = await api.post('api/login/', {
        username: username,
        password: password
      });

      const { access_token, user } = response.data;
      
      // Lưu vào Context (Context sẽ lo việc lưu localStorage)
      login(user, access_token);
      
      // Chuyển hướng dựa trên vai trò từ Backend trả về
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'LIBRARIAN') {
        navigate('/librarian');
      } else {
        navigate('/'); // Độc giả về trang chủ
      }

    } catch (err) {
      console.error(err);
      setErrorMsg('Tên đăng nhập hoặc mật khẩu không đúng!');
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
              src="https://res.cloudinary.com/desvczltb/image/upload/v1764775625/Hello-rafiki_u33kor.svg"
              alt="Login Illustration"
              className="img-fluid" 
              style={{ maxHeight: '300px' }} 
            />
          </div>

          {/* Cột phải: Form đăng nhập */}
          <div className="col-md-6 bg-white p-5">
            <div className="mb-4">
              <h2 className="fw-bold text-primary">Chào mừng quay trở lại!</h2>
              <p className="text-muted small">Tra cứu, mượn sách và quản lý tài liệu nhanh chóng.</p>
            </div>

            {errorMsg && (
              <div className="alert alert-danger py-2">{errorMsg}</div>
            )}

            <form onSubmit={handleLogin}>

              {/* Tên đăng nhập */}
              <div className="mb-3">
                <input 
                  type="text" 
                  className="form-control form-control-lg bg-light fs-6 border-0" 
                  placeholder="Tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required 
                />
              </div>

              {/* Mật khẩu */}
              <div className="mb-3 position-relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="form-control form-control-lg bg-light fs-6 border-0" 
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                {/* Nút Ẩn/Hiện mật khẩu (Giữ nguyên Emoji như yêu cầu) */}
                <span 
                  className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                  style={{ cursor: 'pointer', fontSize: '1.2rem', userSelect: 'none' }} 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>

              {/* Ghi nhớ & Quên mật khẩu */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label text-secondary small" htmlFor="rememberMe">
                    Ghi nhớ tôi
                  </label>
                </div>
                <Link className="text-decoration-none text-primary fw-bold small" to="/forgot-password">
                  Quên mật khẩu?
                </Link>
              </div>

              {/* Nút Submit */}
              <button type="submit" className="btn btn-primary w-100 py-2 fs-6 fw-bold rounded-3">
                Đăng nhập
              </button>

              {/* Đăng ký */}
              <div className="text-center mt-4 small text-secondary"> 
                Bạn chưa có thẻ thư viện?{' '}
                <Link to="/register" className="text-primary text-decoration-none fw-bold">
                  Đăng ký ngay
                </Link>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}