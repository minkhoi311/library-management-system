import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import api from '../api/axios';

export default function ReaderBorrow() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Lấy thông tin sách để hiển thị xác nhận
  useEffect(() => {
    api.get(`books/${id}/`)
      .then(response => {
        setBook(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi tải thông tin sách:", err);
        setError('Không thể tải thông tin sách. Vui lòng thử lại sau.');
        setLoading(false);
      });
  }, [id]);

  const handleConfirmBorrow = async () => {
    setSubmitting(true);
    setError('');
    
    try {
      // Gọi API tạo phiếu mượn (Yêu cầu Backend tự lấy user từ Token)
      const response = await api.post('borrow-records/request_borrow/', {
        book_id: book.book_id
      });

      if (response.status === 201 || response.status === 200) {
        alert("Yêu cầu mượn sách thành công! Vui lòng chờ thủ thư duyệt.");
        navigate('/profile'); // Chuyển hướng về trang cá nhân để xem lịch sử mượn
      }
    } catch (err) {
      console.error("Lỗi khi mượn sách:", err);
      setError(err.response?.data?.message || err.response?.data?.detail || "Có lỗi xảy ra khi tạo yêu cầu mượn sách.");
    } finally {
      setSubmitting(false);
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

  if (error && !book) {
    return (
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Header />
        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
          <h3 className="fw-bold text-danger">Lỗi!</h3>
          <p className="text-muted">{error}</p>
          <button onClick={() => navigate(-1)} className="btn btn-outline-primary mt-3">Quay lại</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <main className="flex-grow-1 py-5">
        <div className="container" style={{ maxWidth: '800px' }}>
          
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden p-4 bg-white">
            <h3 className="fw-bold text-center mb-4 text-primary">Xác nhận yêu cầu mượn sách</h3>
            
            {error && (
              <div className="alert alert-danger rounded-3 mb-4" role="alert">
                <i className="fas fa-exclamation-circle me-2"></i> {error}
              </div>
            )}

            <div className="row g-4 align-items-center bg-light rounded-3 p-3 mx-0 mb-4">
              <div className="col-sm-3 text-center">
                <img 
                  src={book.book_cover || 'https://via.placeholder.com/150x220?text=No+Cover'} 
                  alt={book.title} 
                  className="img-fluid rounded shadow-sm"
                  style={{ maxHeight: '180px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-sm-9">
                <h4 className="fw-bold mb-2">{book.title}</h4>
                <p className="text-muted mb-1">
                  <strong>Tác giả:</strong> {Array.isArray(book.authors) ? book.authors.join(', ') : book.authors}
                </p>
                <p className="text-muted mb-1">
                  <strong>Danh mục:</strong> {book.category_name}
                </p>
                <p className="text-muted mb-0">
                  <strong>Tình trạng kho:</strong> <span className="text-success fw-bold">{book.avail_quantity} cuốn sẵn sàng</span>
                </p>
              </div>
            </div>

            <div className="alert alert-info border-0 bg-primary-subtle text-dark rounded-3 mb-4">
              <h6 className="fw-bold mb-2"><i className="fas fa-info-circle me-2"></i>Quy trình mượn sách online:</h6>
              <ol className="mb-0 ps-3">
                <li>Nhấn xác nhận để gửi yêu cầu đến hệ thống.</li>
                <li>Thủ thư sẽ tiếp nhận và chuẩn bị sách cho bạn (Trạng thái: <strong>UNBORROW</strong>).</li>
                <li>Bạn đến quầy thư viện đọc mã sinh viên/phiếu mượn để nhận sách.</li>
              </ol>
            </div>

            <div className="d-flex justify-content-end gap-3 border-top pt-4">
              <button 
                className="btn btn-light border fw-medium px-4 rounded-pill"
                onClick={() => navigate(-1)}
                disabled={submitting}
              >
                Hủy bỏ
              </button>
              <button 
                className="btn btn-primary fw-bold px-5 rounded-pill shadow-sm"
                onClick={handleConfirmBorrow}
                disabled={submitting || book.avail_quantity <= 0}
              >
                {submitting ? (
                  <><span className="spinner-border spinner-border-sm me-2" /> Đang xử lý...</>
                ) : (
                  <><i className="fas fa-check me-2"></i> Gửi yêu cầu mượn</>
                )}
              </button>
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}