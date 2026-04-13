import React, { useState } from "react";
import api from "../../api/axios";
// import "../styles/admin.css";

export default function ReturnPage() {
  const [recordId, setRecordId] = useState("");
  const [recordData, setRecordData] = useState(null);
  const [condition, setCondition] = useState("GOOD"); // Backend yêu cầu: GOOD, DAMAGED, LOST
  const [message, setMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. GỌI API KIỂM TRA PHIẾU MƯỢN
  const handleCheck = async () => {
    setMessage({ type: "", text: "" });
    setRecordData(null);
    
    if (!recordId) {
      setMessage({ type: "error", text: "Vui lòng nhập Mã phiếu mượn!" });
      return;
    }

    try {
      // Lấy thông tin phiếu mượn theo ID
      const response = await api.get(`borrow-records/${recordId}/`);
      setRecordData(response.data);
    } catch (error) {
      // Nếu nhập sai ID hoặc backend trả về lỗi 404
      setMessage({ type: "error", text: "Không tìm thấy Phiếu mượn hợp lệ với ID này!" });
    }
  };

  // 2. GỌI API XÁC NHẬN TRẢ SÁCH (IN)
  const handleConfirmReturn = async () => {
    setIsSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      // Endpoint Checkin theo ViewSet của Backend (PUT /api/borrow-records/{id}/in/)
      const response = await api.put(`borrow-records/${recordData.record_id}/in/`, {
        condition: condition
      });

      setMessage({ type: "success", text: response.data.message || "Xác nhận trả sách thành công!" });
      setRecordData(null); // Reset dữ liệu sau khi trả xong
      setRecordId("");
      
    } catch (error) {
      // Bắt các lỗi validate từ Serializer của Backend
      if (error.response && error.response.data) {
        // Ví dụ: Lỗi condition không hợp lệ, hoặc lỗi custom từ checkin
        const errorData = error.response.data;
        const errorMsg = errorData.condition ? errorData.condition[0] : (errorData.detail || "Có lỗi xảy ra. Vui lòng thử lại!");
        setMessage({ type: "error", text: errorMsg });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format ngày để hiển thị
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("vi-VN");
  };

  return (
    <div className="return-page">
      <h3>Quản lý mượn / trả &gt; Trả sách</h3>

      {/* HIỂN THỊ THÔNG BÁO LỖI / THÀNH CÔNG */}
      {message.text && (
        <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"} my-3`}>
          {message.text}
        </div>
      )}

      <div className="return-box mt-4">
        <h4>Tra cứu phiếu trả</h4>

        {/* BỘ TÌM KIẾM THEO MÃ PHIẾU */}
        <div className="form-row">
          <label>Mã Phiếu Mượn (ID):</label>
          <input 
            className="input-white form-control w-auto d-inline-block" 
            placeholder="Nhập ID phiếu mượn..." 
            value={recordId}
            onChange={(e) => setRecordId(e.target.value)}
          />
        </div>

        <div className="center mt-3">
          <button className="btn-custom" onClick={handleCheck}>Kiểm tra</button>
        </div>

        {/* THÔNG TIN CHI TIẾT (Chỉ hiện khi gọi API thành công) */}
        {recordData && (
          <>
            <div className="info-container mt-4">
              <div className="info-left">
                <h5>Thông tin phiếu mượn</h5>
                <p><b>Mã PM:</b> {recordData.record_id}</p>
                {/* Do Backend đang trả về ID reader, ta hiển thị ID */}
                <p><b>Mã Độc giả:</b> {recordData.reader}</p>
                <p><b>Sách:</b> {recordData.book?.title}</p>
                <p><b>Ngày mượn:</b> {formatDate(recordData.borrow_date)}</p>
                <p><b>Hạn trả:</b> {formatDate(recordData.due_date)}</p>
              </div>

              <div className="info-right">
                <p>
                  <b>Trạng thái: </b> 
                  <span className={recordData.is_overdue ? "text-danger fw-bold" : "text-primary fw-bold"}>
                    {recordData.status === 'BORROWED' && !recordData.is_overdue ? 'Đang mượn' : 
                     recordData.status === 'OVERDUE' ? 'Trễ hạn' : recordData.status}
                  </span>
                </p>
                
                {/* Dropdown để thủ thư chọn tình trạng sách thực tế */}
                <div className="mt-3">
                  <label className="fw-bold mb-1">Tình trạng sách khi trả:</label>
                  <select 
                    className="form-select" 
                    value={condition} 
                    onChange={(e) => setCondition(e.target.value)}
                  >
                    <option value="GOOD">Bình thường (GOOD)</option>
                    <option value="DAMAGED">Hư hỏng (DAMAGED)</option>
                    <option value="LOST">Làm mất (LOST)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="center mt-4">
              <button 
                className="btn btn-success fw-bold px-4 py-2" 
                onClick={handleConfirmReturn}
                disabled={isSubmitting || recordData.status === 'RETURNED'}
              >
                {isSubmitting ? "Đang xử lý..." : "Xác nhận trả sách"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}