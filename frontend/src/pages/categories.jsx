import "../styles/admin.css";

export default function CategoryPage() {
  return (
    <div className="category-container">
      
      {/* Tiêu đề */}
      <h3 className="page-title">
        Quản lý thư viện &gt; Danh mục
      </h3>

      {/* Thanh tìm kiếm + nút */}
      <div className="top-bar">
        <input 
          className="search-input"
          placeholder="Tìm kiếm..." 
        />
        <button className="add-btn">+ Thêm</button>
      </div>

      {/* Bảng */}
      <div className="table-box">
        <table className="category-table">
          <thead>
            <tr>
              <th style={{ width: "10%" }}>ID</th>
              <th style={{ width: "25%" }}>Danh mục</th>
              <th style={{ width: "50%" }}>Mô tả</th>
              <th style={{ width: "15%" }}></th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>01</td>
              <td>Toán học</td>
              <td>Chuyên về đại số, giải tích, hình học và ứng dụng toán học</td>
              <td><button className="delete-btn">Xóa</button></td>
            </tr>

            <tr>
              <td>02</td>
              <td>Tâm lý học</td>
              <td>Nghiên cứu hành vi, cảm xúc và tư duy con người</td>
              <td><button className="delete-btn">Xóa</button></td>
            </tr>

            <tr>
              <td>03</td>
              <td>Công nghệ thông tin</td>
              <td>Lập trình, hệ thống, trí tuệ nhân tạo và dữ liệu</td>
              <td><button className="delete-btn">Xóa</button></td>
            </tr>

            <tr>
              <td>04</td>
              <td>Văn học</td>
              <td>Tác phẩm văn học, tiểu thuyết và thơ ca</td>
              <td><button className="delete-btn">Xóa</button></td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}