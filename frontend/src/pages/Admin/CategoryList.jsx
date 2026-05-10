import React, { useState, useEffect } from 'react';
import api from '../../api/axios'; 

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('categories/')
      .then(response => {
        // CẬP NHẬT: Lấy từ mảng results nếu Backend có phân trang
        setCategories(response.data.results || response.data); 
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi khi gọi API Categories:", err);
        setError("Không thể tải danh mục sách.");
        setLoading(false);
      });
  }, []); 

  if (loading) return <p>Đang tải danh mục...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="mb-4">
      <h4 className="fw-bold text-dark">🏷️ Danh mục sách</h4>
      <ul className="list-group shadow-sm">
        {categories.map((category) => (
          <li key={category.id} className="list-group-item d-flex justify-content-between align-items-center">
            {category.name}
          </li>
        ))}
      </ul>
    </div>
  );
}