import "../styles/admin.css";

export default function BorrowPage() {
  return (
    <div className="borrow-container">
      <h3>Quản lý mượn / trả &gt; Mượn sách</h3>

      <div className="card-box">
        {/* HEADER */}
        <div className="card-header">
          <h5>Quản lý phiếu mượn</h5>

          <div className="top-bar">
            <input
              className="search-input"
              placeholder="Tìm mã phiếu, độc giả..."
            />
            <button className="btn-custom">+ Tạo phiếu</button>
          </div>
        </div>

        {/* FORM */}
        <div className="form-group">
          <label>Mã Độc Giả:</label>
          <input value="2351050000" readOnly />
        </div>

        <div className="form-group">
          <label>Mã sách:</label>
          <input value="BMF6703" readOnly />
        </div>

        {/* BUTTON KIỂM TRA */}
        <div className="btn-center">
          <button className="btn-check">Kiểm tra</button>
        </div>

        {/* THÔNG TIN */}
        <div className="info-box">
          <div className="info-section">
            <h5>Thông tin độc giả</h5>
            <p><b>Độc giả:</b> Hà Nguyễn Minh Thư</p>
            <p><b>Tình trạng nợ phạt:</b> Không</p>
          </div>

          <div className="divider"></div>

          <div className="info-section">
            <h5>Thông tin sách</h5>
            <p><b>Tiêu đề:</b> Kiểm thử phần mềm</p>
            <p><b>Tình trạng:</b> Có sẵn</p>
          </div>
        </div>

        {/* BUTTON XÁC NHẬN */}
        <div className="btn-center">
          <button className="btn-confirm">Xác nhận mượn</button>
        </div>
      </div>
    </div>
  );
}