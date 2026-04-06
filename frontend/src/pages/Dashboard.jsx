import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Dashboard() {
  const { user } = useAuth();
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu sách đang mượn từ API giống Profile.jsx
  useEffect(() => {
    api.get('api/borrowed-books/')
      .then(response => {
        setBorrowedBooks(response.data.results || response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Lỗi lấy dữ liệu Dashboard:", error);
        setLoading(false);
      });
  }, []);

  // Tính toán các con số thống kê
  const stats = {
    borrowing: borrowedBooks.filter(b => !b.is_overdue).length,
    waiting: 0, // Phần này tùy thuộc backend API đơn chờ duyệt chưa
    overdue: borrowedBooks.filter(b => b.is_overdue).length
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="container py-5 flex-grow-1">
        <h2 className="fw-bold mb-4 text-primary">Dashboard cá nhân</h2>

        <div className="row g-4">
          {/*HÀNG 1: THÔNG TIN & THỐNG KÊ */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">Thông Tin Sinh Viên</h5>
                <div className="d-flex align-items-center mb-3">
                  <img 
                    src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.full_name || user?.username}&background=0D8ABC&color=fff`}
                    className="rounded-circle me-3 shadow-sm"
                    style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                    alt="Avatar"
                  />
                  <div>
                    <h6 className="fw-bold mb-0">{user?.full_name || user?.username}</h6>
                    <small className="text-muted">MSSV: {user?.student_id || 'N/A'}</small>
                  </div>
                </div>
                <p className="small text-secondary mb-1">📧 {user?.email}</p>
                <p className="small text-secondary">📍 {user?.address || 'Chưa cập nhật'}</p>
                <Link to="/profile" className="btn btn-sm btn-outline-primary w-100 rounded-pill mt-2">Chỉnh sửa Profile</Link>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 text-center">
                <h5 className="fw-bold mb-4 text-start">Tóm tắt hoạt động</h5>
                <div className="row mt-3">
                  <div className="col-4 border-end">
                    <h3 className="fw-bold text-primary">{stats.borrowing}</h3>
                    <small className="text-muted">Đang mượn</small>
                  </div>
                  <div className="col-4 border-end">
                    <h3 className="fw-bold text-warning">{stats.waiting}</h3>
                    <small className="text-muted">Chờ duyệt</small>
                  </div>
                  <div className="col-4">
                    <h3 className="fw-bold text-danger">{stats.overdue}</h3>
                    <small className="text-muted">Quá hạn</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100 bg-primary text-white">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">Sách Đến Hạn Trả</h5>
                {borrowedBooks.length > 0 ? (
                    <div className="small">
                        <p className="mb-1">Cuốn: <strong>{borrowedBooks[0].book?.title}</strong></p>
                        <p className="mb-0">Hạn trả: {formatDate(borrowedBooks[0].due_date)}</p>
                        <button className="btn btn-light btn-sm w-100 mt-3 rounded-pill fw-bold">Yêu cầu gia hạn</button>
                    </div>
                ) : (
                    <p className="small opacity-75">Hiện tại bạn không có sách sắp đến hạn.</p>
                )}
              </div>
            </div>
          </div>

          {/* HÀNG 2: MƯỢN TRẢ & LỊCH SỬ */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold m-0">Đăng ký Mượn/Trả sách</h5>
                    <Link to="/search" className="btn btn-sm btn-primary rounded-pill px-3">+ Mượn thêm</Link>
                </div>
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr className="small text-uppercase">
                                <th>Sách</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {borrowedBooks.map(item => (
                                <tr key={item.id} className="small">
                                    <td><strong>{item.book?.title}</strong></td>
                                    <td>
                                        <span className={`badge rounded-pill ${item.is_overdue ? 'bg-danger' : 'bg-success'}`}>
                                            {item.is_overdue ? 'Quá hạn' : 'Đang mượn'}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn btn-outline-danger btn-sm rounded-3">Trả sách</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">Lịch sử mượn/trả</h5>
                <div className="list-group list-group-flush">
                    {borrowedBooks.slice(0, 3).map(item => (
                        <div key={item.id} className="list-group-item px-0 border-0 mb-2">
                            <div className="d-flex justify-content-between">
                                <h6 className="mb-0 small fw-bold text-truncate" style={{maxWidth: '200px'}}>{item.book?.title}</h6>
                                <span className="small text-muted">{formatDate(item.borrow_date)}</span>
                            </div>
                            <small className="text-success">Đã xác nhận</small>
                        </div>
                    ))}
                </div>
                <button className="btn btn-link btn-sm text-decoration-none w-100 mt-2">Xem tất cả lịch sử ➜</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}