import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import api from '../api/axios';

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch danh sách đặt trước
  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const response = await api.get('reservations/');
      const data = response.data.results || response.data;
      setReservations(data);
    } catch (err) {
      console.error("Lỗi tải danh sách đặt trước:", err);
      setError("Không thể tải dữ liệu. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  // Hàm Hủy (Xóa cứng) đơn đặt trước
  const handleCancelReservation = async (reservationId) => {
    if (!window.confirm("Bạn có chắc chắn muốn hủy đặt trước cuốn sách này?")) return;

    try {
      await api.delete(`reservations/${reservationId}/`);
      // Lọc bỏ record vừa xóa khỏi UI
      setReservations(prev => prev.filter(res => res.reservation_id !== reservationId));
    } catch (err) {
      console.error("Lỗi khi hủy đơn:", err);
      alert(err.response?.data?.detail || "Lỗi không thể hủy đơn.");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString('vi-VN');
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 py-5">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark m-0"><i className="fas fa-bookmark text-warning me-2"></i> Sách đã Đặt trước</h3>
            <Link to="/profile" className="btn btn-outline-secondary btn-sm rounded-pill px-3">Quay lại Profile</Link>
          </div>

          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-body p-0">
              {loading ? (
                <div className="text-center p-5">
                  <div className="spinner-border text-primary" role="status"></div>
                </div>
              ) : error ? (
                <div className="alert alert-danger m-4">{error}</div>
              ) : reservations.length === 0 ? (
                <div className="text-center p-5 bg-white">
                  <div className="fs-1 mb-3 opacity-50">🔔</div>
                  <h6 className="fw-bold text-secondary">Bạn chưa đặt trước cuốn sách nào.</h6>
                  <p className="text-muted small">Hãy dùng tính năng này khi cuốn sách bạn cần tạm hết trong kho.</p>
                  <Link to="/search" className="btn btn-primary rounded-pill px-4 mt-2">Tìm sách</Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="ps-4">Tên sách</th>
                        <th>Ngày đặt</th>
                        <th>Trạng thái</th>
                        <th className="text-end pe-4">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.map((res) => (
                        <tr key={res.reservation_id}>
                          <td className="ps-4 fw-medium text-dark">{res.book_title}</td>
                          <td className="text-muted small">{formatDate(res.reserve_date)}</td>
                          <td>
                            {res.status === 'PENDING' ? (
                              <span className="badge bg-warning text-dark"><i className="fas fa-hourglass-half me-1"></i> Đang chờ sách</span>
                            ) : res.status === 'FULFILLED' ? (
                              <span className="badge bg-success"><i className="fas fa-check-circle me-1"></i> Đã có sách (Đến nhận ngay)</span>
                            ) : (
                              <span className="badge bg-secondary">{res.status}</span>
                            )}
                          </td>
                          <td className="text-end pe-4">
                            {/* Chỉ cho phép xóa đơn đang PENDING */}
                            {res.status === 'PENDING' ? (
                              <button 
                                onClick={() => handleCancelReservation(res.reservation_id)}
                                className="btn btn-outline-danger btn-sm rounded-pill fw-medium px-3"
                              >
                                Hủy đặt
                              </button>
                            ) : (
                              <span className="text-muted small fst-italic">Không thể hủy</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}