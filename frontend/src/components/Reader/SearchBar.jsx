import React, { useState, useEffect } from 'react';
import api from './../../api/axios'; 

const SearchBar = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('api/categories/')
      .then(response => {
        if (response.data.results) {
          setCategories(response.data.results);
        } else {
          setCategories(response.data);
        }
      })
      .catch(error => console.error("Lỗi tải danh mục ở SearchBar:", error));
  }, []);

  return (
    <div className="container position-relative" style={{ marginTop: '-35px', zIndex: 10 }}>
      <div className="card shadow border-0 rounded-4 p-2 bg-white">
        <form className="d-flex flex-column flex-md-row gap-2" onSubmit={(e) => e.preventDefault()}>
          
          {/* Select danh mục động */}
          <select className="form-select border-0 bg-light fw-medium" style={{ width: 'auto', minWidth: '180px' }}>
            <option value="all">Tất cả danh mục</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <input type="text" className="form-control border-0 bg-light" placeholder="Nhập tên sách, tác giả hoặc từ khóa..." />
          <button type="submit" className="btn btn-primary px-4 fw-bold rounded-3">TÌM KIẾM</button>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;