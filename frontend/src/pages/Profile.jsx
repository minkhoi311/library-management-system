import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
 
export default function ReaderProfile() {
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    full_name: user?.full_name || '', 
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    api.get('borrow-records/')
      .then(response => {
        const records = response.data.results || response.data;
        // CẬP NHẬT: Lọc ra những cuốn Đang chờ duyệt (UNBORROW), Đang mượn (BORROWED), hoặc Trễ hạn (OVERDUE)
        const activeBooks = Array.isArray(records) 
          ? records.filter(item => 
              item.status === 'UNBORROW' || 
              item.status === 'BORROWED' || 
              item.status === 'OVERDUE'
            )
          : [];
        setBorrowedBooks(activeBooks);
      })
      .catch(error => {
        console.error("Lỗi lấy danh sách sách từ Backend:", error);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file)); 
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const submitData = new FormData();
    submitData.append('full_name', formData.full_name);
    submitData.append('phone', formData.phone);
    submitData.append('address', formData.address);
    
    if (avatarFile) {
      submitData.append('avatar', avatarFile);
    }

    try {
      const response = await api.patch('users/current-user/', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      const updatedUser = { 
        ...user, 
        ...formData,
        avatar: response.data.avatar
      };
      
      login(updatedUser, localStorage.getItem('access_token')); 
      
      setMessage({ type: 'success', text: 'Cập nhật thông tin thành công!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error(error);
      if (error.response?.data?.phone) {
        setMessage({ type: 'danger', text: error.response.data.phone[0] });
      } else {
        setMessage({ type: 'danger', text: 'Cập nhật thất bại. Vui lòng kiểm tra lại!' });
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const renderAuthors = (authorsData) => {
    if (Array.isArray(authorsData)) return authorsData.join(', ');
    return authorsData || 'Đang cập nhật';
  };

  return (
    <div className="container py-5 min-vh-100">
      
      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show position-fixed end-0 me-4 shadow`}
             style={{ top: '80px', zIndex: 9999, minWidth: '250px', transition: 'opacity 0.5s ease' }}>
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
        </div>
      )}

      <div className="row g-4">
        {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
        <div className="col-lg-5 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <div className="position-relative d-inline-block">
                  <img 
                    src={user.avatar || `https://ui-avatars.com/api/?name=U&background=0D8ABC&color=fff&size=150`}
                    className="rounded-circle border border-3 border-white shadow-sm mb-3"
                    style={{ width: '110px', height: '110px', objectFit: 'cover' }}
                    alt="User Avatar"
                  />
                  <label className="btn btn-sm btn-primary rounded-circle position-absolute bottom-0 end-0 border border-2 border-white d-flex align-items-center justify-content-center mb-3 me-2"
                         style={{ width: '32px', height: '32px', cursor: 'pointer' }}>
                    <i className="fas fa-camera text-white" style={{ fontSize: '0.8rem' }}></i>
                    <input type="file" className="d-none" accept="image/*" onChange={handleAvatarChange} />
                  </label>
                </div>
                <h5 className="fw-bold mb-1">{formData.full_name || user?.username}</h5>
                <p className="text-muted small">Độc giả Thư Viện XYZ</p>
              </div>

              <form onSubmit={handleUpdateProfile}>
                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">HỌ VÀ TÊN</label>
                  <input type="text" className="form-control bg-light border-0" 
                         name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Nhập họ và tên..." />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">EMAIL (Không thể đổi)</label>
                  <input type="email" className="form-control bg-light border-0 text-muted" 
                         value={user?.email || ''} readOnly />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">ĐỊA CHỈ</label>
                  <input type="text" className="form-control bg-light border-0" 
                         name="address" value={formData.address} onChange={handleChange} placeholder="Nhập địa chỉ..." />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">SỐ ĐIỆN THOẠI</label>
                  <input type="tel" className="form-control bg-light border-0" 
                         name="phone" value={formData.phone} onChange={handleChange} placeholder="Nhập số điện thoại..." />
                </div>

                <div className="d-grid mt-4">
                  <button type="submit" className="btn btn-primary fw-bold py-2 rounded-3 shadow-sm">
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="list-group list-group-flush p-2">
              <Link to="/change-password" className="list-group-item list-group-item-action border-0 rounded-3 p-3 d-flex align-items-center mb-1 hover-bg-light">
                <div className="text-warning rounded-3 me-3 fs-5">🔒</div>
                <div className="flex-grow-1">
                  <h6 className="mb-0 fw-semibold text-dark">Đổi mật khẩu</h6>
                  <small className="text-muted">Bảo vệ tài khoản</small>
                </div>
                <span className="text-muted small">➜</span>
              </Link>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: SÁCH ĐANG MƯỢN */}
        <div className="col-lg-7 col-xl-8">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-dark m-0">📚 Sách đang mượn</h4>
            <Link to="/borrow-history" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
              Xem lịch sử ➜
            </Link>
          </div>

          {borrowedBooks.length > 0 ? (
            borrowedBooks.map((item) => (
              <div key={item.record_id || item.id} className="card border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                <div className="row g-0">
                  <div className="col-md-3 position-relative bg-light d-flex align-items-center justify-content-center p-3">
                    <img src={item.book?.book_cover || 'https://via.placeholder.com/150x200?text=Book+Cover'} 
                         className="img-fluid rounded-3 shadow-sm" alt="Book cover" style={{ maxHeight: '140px', objectFit: 'cover' }} />
                    
                    {/* CẬP NHẬT: Hiển thị 3 loại trạng thái */}
                    {item.status === 'UNBORROW' || item.librarian === null ? (
                      <span className="badge bg-warning text-dark position-absolute top-0 start-0 m-2 shadow-sm">Đang chờ duyệt</span>
                    ) : item.status === 'OVERDUE' || item.is_overdue ? (
                      <span className="badge bg-danger position-absolute top-0 start-0 m-2 shadow-sm">Đã quá hạn</span>
                    ) : (
                      <span className="badge bg-primary position-absolute top-0 start-0 m-2 shadow-sm">Đang mượn</span>
                    )}
                  </div>
                  
                  <div className="col-md-9">
                    <div className="card-body p-4 h-100 d-flex flex-column justify-content-center">
                      <h5 className="card-title fw-bold text-dark mb-2">{item.book?.title}</h5>
                      <p className="text-muted small mb-2">Tác giả: <span className="text-dark fw-medium">{renderAuthors(item.book?.authors)}</span></p>
                      
                      <p className="text-muted small mb-2">
                        Ngày tạo đơn: <span className="text-dark fw-medium">{formatDate(item.borrow_date)}</span>
                      </p>
                      
                      <p className={`small mb-0 ${(item.status === 'OVERDUE' || item.is_overdue) ? 'text-danger fw-bold' : 'text-muted'}`}>
                        Hạn trả: {
                          (item.status === 'BORROWED' || item.status === 'OVERDUE') 
                            ? <span className={(item.status === 'OVERDUE' || item.is_overdue) ? '' : 'text-dark fw-medium'}>{formatDate(item.due_date)}</span> 
                            : <span className="fst-italic">Chờ nhận sách</span>
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center p-5 bg-white rounded-4 shadow-sm border-0">
              <div className="fs-1 mb-3 opacity-50">📖</div>
              <h6 className="fw-bold text-secondary">Bạn chưa mượn cuốn sách nào.</h6>
              <Link to="/search" className="btn btn-primary rounded-pill px-4 mt-2">Tra cứu sách</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}