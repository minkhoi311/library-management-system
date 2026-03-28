import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const navigate = useNavigate();

  // Quản lý state cho các trường dữ liệu
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    address: ''
  });

  // State quản lý lỗi và hiển thị mật khẩu
  const [errorMsg, setErrorMsg] = useState('');
  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  // Hàm xử lý khi người dùng gõ vào form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Hàm xử lý submit form
  const handleRegister = (e) => {
    e.preventDefault();

    // Kiểm tra mật khẩu xác nhận
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không trùng khớp!');
      return;
    }

    // Xóa lỗi nếu hợp lệ
    setErrorMsg('');
    
    // Giả lập gọi API đăng ký thành công
    console.log("Dữ liệu đăng ký:", formData);
    alert('Đăng ký thẻ thư viện thành công! Vui lòng đăng nhập.');
    
    // Chuyển hướng về trang đăng nhập
    navigate('/login');
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <div className="row g-0">
          
          {/* Cột trái: Hình ảnh minh họa (Ẩn trên mobile) */}
          <div className="col-md-6 d-none d-md-flex flex-column align-items-center justify-content-center p-5 position-relative" style={{ backgroundColor: '#f0f4f8' }}>
            <div className="position-absolute top-0 start-0 m-4 fw-bold fs-4 text-primary d-flex align-items-center">
              <span className="fs-2 me-2">📚</span> XYZ
            </div>
            {/* Ảnh minh họa: có thể thay bằng link ảnh của bạn */}
            <img 
              src="https://res.cloudinary.com/desvczltb/image/upload/v1764814990/Live_collaboration-cuate_pptsvl.svg"
              alt="Register Illustration"
              className="img-fluid" 
              style={{ maxHeight: '300px' }} 
            />
          </div>

          {/* Cột phải: Form đăng ký */}
          <div className="col-md-6 bg-white p-5">
            <div className="mb-4">
              <h2 className="fw-bold text-primary">Mở thẻ thư viện ngay!</h2>
              <p className="text-muted small">Khám phá hàng ngàn cuốn sách, tài liệu học tập và nghiên cứu tại Thư Viện XYZ.</p>
            </div>

            {/* Hiển thị lỗi nếu có */}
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
                  pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                  title="Vui lòng nhập đúng địa chỉ email (VD: user@example.com)"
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
                  pattern=".{3,20}"
                  title="Username phải dài từ 3-20 ký tự."
                  required 
                />
              </div>

              {/* Mật khẩu & Xác nhận mật khẩu trên cùng 1 hàng */}
              <div className="row mb-3">
                {/* Mật khẩu */}
                <div className="col-md-6 mb-3 mb-md-0 position-relative">
                  <input 
                    type={showPass1 ? "text" : "password"} 
                    className="form-control form-control-lg bg-light fs-6 border-0 pe-5" 
                    placeholder="Mật khẩu" 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}"
                    title="Mật khẩu ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt."
                    required 
                  />
                  <span 
                    className="position-absolute top-50 end-0 translate-middle-y me-3 text-secondary"
                    style={{ cursor: 'pointer', fontSize: '1.1rem' }} 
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
                    style={{ cursor: 'pointer', fontSize: '1.1rem' }} 
                    onClick={() => setShowPass2(!showPass2)}
                  >
                    {showPass2 ? '🙈' : '👁️'}
                  </span>
                </div>
              </div>

              {/* Địa chỉ */}
              <div className="mb-4">
                <input 
                  type="text" 
                  className="form-control form-control-lg bg-light fs-6 border-0" 
                  placeholder="Địa chỉ liên hệ" 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              {/* Nút Submit */}
              <button type="submit" className="btn btn-primary w-100 py-2 fs-6 fw-bold rounded-3">
                Đăng ký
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