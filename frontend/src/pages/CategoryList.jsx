import React, { useState, useEffect } from 'react';
import api from './../api/axios'; // Import instance axios bạn đã tạo

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Sử dụng 'api' từ file axios.js, nó sẽ tự gọi đến 'http://127.0.0.1:8000/api/categories/'
    api.get('api/categories/')
      .then(response => {
        setCategories(response.data); // Lưu dữ liệu JSON từ Django vào state
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi khi gọi API Categories:", err);
        setError("Không thể tải danh mục sách.");
        setLoading(false);
      });
  }, []); // [] đảm bảo API chỉ gọi 1 lần khi component mount

  if (loading) return <p>Đang tải danh mục...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="mb-4">
      <h4 className="fw-bold text-dark">🏷️ Danh mục sách</h4>
      <ul className="list-group">
        {categories.map((category) => (
          <li key={category.id} className="list-group-item d-flex justify-content-between align-items-center">
            {category.name}
            {/* Bạn có thể in thêm description nếu cần */}
          </li>
        ))}
      </ul>
    </div>
  );
}