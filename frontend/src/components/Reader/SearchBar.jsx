import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Thêm Hook chuyển trang
import api from './../../api/axios'; 

const SearchBar = () => {
  const navigate = useNavigate();
  
  const [categories, setCategories] = useState([]);
  
  // 1. TẠO STATE ĐỂ LƯU TỪ KHÓA VÀ DANH MỤC NGƯỜI DÙNG CHỌN
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  // 2. HÀM XỬ LÝ KHI BẤM NÚT TÌM KIẾM
  const handleSearch = (e) => {
    e.preventDefault();
    
    // Tạo cấu trúc query params (VD: ?title=abc&category=1)
    const queryParams = new URLSearchParams();
    
    if (keyword.trim()) {
      queryParams.append('title', keyword.trim());
    }
    if (selectedCategory !== 'all') {
      queryParams.append('category', selectedCategory);
    }

    // Chuyển hướng sang trang /search kèm theo url params
    navigate(`/search?${queryParams.toString()}`);
  };

  return (
    <div className="container position-relative" style={{ marginTop: '-35px', zIndex: 10 }}>
      <div className="card shadow border-0 rounded-4 p-2 bg-white">
        {/* Gắn hàm handleSearch vào form */}
        <form className="d-flex flex-column flex-md-row gap-2" onSubmit={handleSearch}>
          
          {/* Select danh mục */}
          <select 
            className="form-select border-0 bg-light fw-medium" 
            style={{ width: 'auto', minWidth: '180px' }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((category) => (
              // Nhớ dùng category.category_id cho khớp với CSDL nhé (nếu Model của bạn là category_id)
              <option key={category.category_id || category.id} value={category.category_id || category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Ô nhập từ khóa */}
          <input 
            type="text" 
            className="form-control border-0 bg-light" 
            placeholder="Nhập tên sách, tác giả hoặc từ khóa..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          
          <button type="submit" className="btn btn-primary px-4 fw-bold rounded-3">
            TÌM KIẾM
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;