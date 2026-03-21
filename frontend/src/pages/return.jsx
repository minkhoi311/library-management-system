import "../styles/admin.css";

export default function ReturnPage() {
  return (
    <div className="return-page">
      <h3>Quản lý mượn / trả &gt; Trả sách</h3>

      {/* Thanh tìm kiếm */}
      <div className="top-bar">
        <input className="search-input" placeholder="Tìm mã phiếu, độc giả..." />
        <button className="btn-custom">+ Tạo phiếu</button>
      </div>

      <div className="return-box">
        <h4>Quản lý phiếu trả</h4>

        {/* Form */}
        <div className="form-row">
          <label>Mã Độc Giả:</label>
          <input className="input-white" value="2351050000" readOnly />
        </div>

        <div className="form-row">
          <label>Mã sách:</label>
          <input className="input-white" value="BMF6703" readOnly />
        </div>

        <div className="center">
          <button className="btn-custom">Kiểm tra</button>
        </div>

        {/* Thông tin */}
        <div className="info-container">
          
          <div className="info-left">
            <h5>Thông tin phiếu mượn</h5>
            <p><b>Mã PM:</b> PM66</p>
            <p><b>Độc giả:</b> Nguyễn Văn A</p>
            <p><b>Thủ thư:</b> Trần Thị B</p>
            <p><b>Ngày mượn:</b> 01/03/2026</p>
            <p><b>Hạn trả:</b> 02/04/2026</p>
            <p><b>Sách:</b> Tư tưởng Hồ Chí Minh về công tác cán bộ</p>
          </div>

          <div className="info-right">
            <p><b>Ngày trả:</b> 08/04/2026</p>
            <p><b>Trạng thái:</b> Trễ hạn</p>
            <p><b>Tổng cộng phí phạt:</b> 60.000</p>
            <p><b>Tình trạng thanh toán:</b> Chưa đóng</p>
          </div>

        </div>

        <div className="center">
          <button className="btn-custom">Xác nhận trả</button>
        </div>
      </div>
    </div>
  );
}