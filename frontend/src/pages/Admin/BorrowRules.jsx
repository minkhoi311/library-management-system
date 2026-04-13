import React, { useState, useEffect } from 'react';
import api from '../../api/axios'; 

export default function BorrowRuleConfig() {
  const [rules, setRules] = useState({
    max_borrow_days: '',
    fine_per_day: '',
    max_renew_times: '',
    max_renew_days: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      // Đã sửa đường dẫn thành 'rules/' cho khớp với Backend urls.py của bạn
      const response = await api.get('rules/');
      setRules(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Lỗi lấy quy định:", error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setRules({ ...rules, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Gọi PUT để cập nhật
      await api.put('rules/', rules);
      setMessage({ type: 'success', text: 'Lưu cấu hình hệ thống thành công!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Lỗi cập nhật cấu hình! Vui lòng thử lại.' });
    }
  };

  if (loading) return <div className="text-center py-5">Đang tải dữ liệu...</div>;

  return (
    <div className="d-flex flex-column min-vh-100 bg-light py-5">
      {/* Đã bọc cấu trúc vào thẻ <main> cho chuẩn JSX */}
      <main className="container flex-grow-1">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className="card shadow border-0">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="mb-0 text-center text-uppercase fw-bold">
                  ⚙️ Thiết lập quy định mượn trả
                </h5>
              </div>

              <div className="card-body p-4">
                {message.text && (
                  <div className={`alert alert-${message.type} fade show`} role="alert">
                    {message.text}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Số ngày mượn tối đa</label>
                    <div className="input-group">
                      <input type="number" name="max_borrow_days" className="form-control"
                             value={rules.max_borrow_days} onChange={handleChange} required />
                      <span className="input-group-text">ngày</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Tiền phạt quá hạn/ngày</label>
                    <div className="input-group">
                      <input type="number" name="fine_per_day" className="form-control"
                             value={rules.fine_per_day} onChange={handleChange} required />
                      <span className="input-group-text">VNĐ</span>
                    </div>
                  </div>

                  <hr className="my-4" />

                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <label className="form-label fw-bold">Số lần gia hạn tối đa</label>
                      <input type="number" name="max_renew_times" className="form-control"
                             value={rules.max_renew_times} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-4">
                      <label className="form-label fw-bold">Số ngày mỗi lần gia hạn</label>
                      <div className="input-group">
                        <input type="number" name="max_renew_days" className="form-control"
                               value={rules.max_renew_days} onChange={handleChange} required />
                        <span className="input-group-text">ngày</span>
                      </div>
                    </div>
                  </div>

                  <div className="d-grid mt-3">
                    <button type="submit" className="btn btn-primary btn-lg fw-bold shadow-sm">
                      LƯU THAY ĐỔI
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}