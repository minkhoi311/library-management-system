import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import api from '../api/axios';

export default function BookDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // State mới cho quá trình đặt trước
  const [isReserving, setIsReserving] = useState(false);
  const [reserveMessage, setReserveMessage] = useState(null);

  useEffect(() => {
    api.get(`books/${id}/`)
      .then(response => {
        setBook(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Lỗi tải thông tin sách:", error);
        setLoading(false);
      });
  }, [id]);

  const handleReserveBook = async () => {
    if (!localStorage.getItem('access_token')) {
      alert("Bạn cần đăng nhập để sử dụng tính năng Đặt trước sách.");
      navigate('/login');
      return;
    }

    setIsReserving(true);
    setReserveMessage(null);

    try {
      await api.post('reservations/', {
        book_id: book.book_id || book.id
      });

      setReserveMessage({ type: 'success', text: 'Đặt trước thành công! Bạn có thể xem trong danh sách Đặt trước.' });
    } catch (error) {
      console.error("Lỗi đặt trước sách:", error);
      const errorMsg = error.response?.data?.detail || error.response?.data?.message || "Không thể đặt trước. Vui lòng thử lại.";
      setReserveMessage({ type: 'danger', text: errorMsg });
    } finally {
      setIsReserving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header />
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header />
        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
          <div className="fs-1 mb-3">📭</div>
          <h3 className="fw-bold">Không tìm thấy sách!</h3>
          <button onClick={() => navigate(-1)} className="btn btn-primary rounded-pill mt-2 px-4">Quay lại</button>
        </div>
        <Footer />
      </div>
    );
  }

  const displayAuthors = Array.isArray(book.authors) ? book.authors.join(', ') : (book.authors);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <main className="flex-grow-1 py-4">
        <div className="container">
          <button onClick={() => navigate(-1)} className="btn btn-link text-decoration-none text-muted mb-4 px-0 hover-primary">
            <i className="fas fa-arrow-left me-2"></i> Quay lại
          </button>

          {reserveMessage && (
            <div className={`alert alert-${reserveMessage.type} alert-dismissible fade show shadow-sm`} role="alert">
              {reserveMessage.text}
              <button type="button" className="btn-close" onClick={() => setReserveMessage(null)}></button>
            </div>
          )}

          <div className="card border-0 shadow-sm rounded-4 overflow-hidden p-4 p-md-5 bg-white">
            <div className="row g-5">
              
              <div className="col-md-4 col-lg-3 text-center position-relative">
                <img 
                  src={book.book_cover || 'https://via.placeholder.com/300x450?text=Chưa+có+ảnh+bìa'} 
                  alt={book.title} 
                  className="img-fluid rounded-3 shadow"
                  style={{ width: '100%', maxWidth: '280px', objectFit: 'cover' }}
                />
                {book.avail_quantity <= 0 && (
                  <div className="position-absolute top-0 start-50 translate-middle-x w-100 px-3 mt-3">
                    <span className="badge bg-danger shadow fs-6 w-100 py-2">TẠM HẾT SÁCH</span>
                  </div>
                )}
              </div>

              <div className="col-md-8 col-lg-9 d-flex flex-column">
                <div className="mb-2">
                  <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 fw-medium mb-2">
                    {book.category_name || 'Đang cập nhật'}
                  </span>
                </div>
                
                <h2 className="fw-bold text-dark mb-1">{book.title}</h2>
                <h5 className="text-muted mb-4">Tác giả: <span className="text-dark fw-medium">{displayAuthors}</span></h5>
                
                <div className="row bg-light rounded-3 p-3 mb-4 mx-0">
                  <div className="col-sm-6 col-md-4 mb-3 mb-md-0">
                    <p className="text-muted small mb-1"><i className="fas fa-barcode me-1"></i> Mã ISBN</p>
                    <p className="fw-medium text-dark mb-0">{book.isbn || 'N/A'}</p>
                  </div>
                  <div className="col-sm-6 col-md-4 mb-3 mb-md-0">
                    <p className="text-muted small mb-1"><i className="fas fa-calendar-alt me-1"></i> Năm xuất bản</p>
                    <p className="fw-medium text-dark mb-0">{book.published_year || 'N/A'}</p>
                  </div>
                  <div className="col-sm-6 col-md-4">
                    <p className="text-muted small mb-1"><i className="fas fa-building me-1"></i> NXB</p>
                    <p className="fw-medium text-dark mb-0">{book.publisher}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold text-dark mb-3">Tình trạng kho sách:</h6>
                  <div className="d-flex align-items-center gap-4">
                    <div>
                      <span className="text-muted small d-block">Có sẵn để mượn</span>
                      <span className={`fs-4 fw-bold ${book.avail_quantity > 0 ? 'text-success' : 'text-danger'}`}>
                        {book.avail_quantity} <span className="fs-6 fw-normal text-muted">cuốn</span>
                      </span>
                    </div>
                    <div className="border-start ps-4">
                      <span className="text-muted small d-block">Tổng số lượng</span>
                      <span className="fs-5 fw-semibold text-dark">
                        {book.total_quantity} <span className="fs-6 fw-normal text-muted">cuốn</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto d-flex gap-3 pt-4 border-top">
                  {book.avail_quantity > 0 ? (
                    <button 
                      className="btn btn-primary btn-lg fw-bold rounded-pill px-5 shadow-sm"
                      onClick={() => navigate(`/borrow/${book.book_id || book.id}`)}
                    >
                      <i className="fas fa-book-reader me-2"></i> ĐẶT MƯỢN SÁCH
                    </button>
                  ) : (
                    <button 
                      className="btn btn-warning btn-lg fw-bold rounded-pill px-5 shadow-sm text-dark"
                      onClick={handleReserveBook}
                      disabled={isReserving}
                    >
                      {isReserving ? (
                        <><span className="spinner-border spinner-border-sm me-2"></span> Đang xử lý...</>
                      ) : (
                        <><i className="fas fa-bell me-2"></i> ĐẶT TRƯỚC SÁCH</>
                      )}
                    </button>
                  )}
                </div>
                
                {book.avail_quantity <= 0 && (
                  <p className="text-muted small mt-2">
                    <i className="fas fa-info-circle me-1"></i> Sách hiện đã hết. Bạn có thể đặt trước, hệ thống sẽ giữ sách cho bạn ngay khi có người trả.
                  </p>
                )}

              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <style>{`.hover-primary:hover { color: #0d6efd !important; transition: color 0.2s; }`}</style>
    </div>
  );
}