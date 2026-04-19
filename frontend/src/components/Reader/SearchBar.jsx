import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './../../api/axios'; 
import { Container, Card, Form, Button } from 'react-bootstrap';

const SearchBar = () => {
  const navigate = useNavigate();
  
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    api.get('categories/')
      .then(response => {
        setCategories(response.data.results || response.data);
      })
      .catch(error => console.error("Lỗi tải danh mục ở SearchBar:", error));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    
    const queryParams = new URLSearchParams();
    
    if (keyword.trim()) {
      queryParams.append('title', keyword.trim());
    }
    if (selectedCategory !== 'all') {
      queryParams.append('category', selectedCategory);
    }

    navigate(`/search?${queryParams.toString()}`);
  };

  return (
    <Container className="position-relative" style={{ marginTop: '-35px', zIndex: 10 }}>
      <Card className="shadow border-0 rounded-4 p-2 bg-white">
        
        <Form className="d-flex flex-column flex-md-row gap-2" onSubmit={handleSearch}>
          
          <Form.Select 
            className="border-0 bg-light fw-medium" 
            style={{ width: 'auto', minWidth: '180px' }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Tất cả danh mục</option>
            {categories.map((category) => (
              <option key={category.category_id} value={category.category_id}>
                {category.name}
              </option>
            ))}
          </Form.Select>

          <Form.Control 
            type="text" 
            className="border-0 bg-light" 
            placeholder="Nhập tên sách, tác giả hoặc từ khóa..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          
          <Button variant="primary" type="submit" className="px-4 fw-bold rounded-3">
            TÌM KIẾM
          </Button>
          
        </Form>
      </Card>
    </Container>
  );
};

export default SearchBar;