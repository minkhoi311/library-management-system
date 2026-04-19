import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import HeroBanner from './../components/Reader/HeroBanner';
import SearchBar from './../components/Reader/SearchBar';
import BookCard from './../components/Reader/BookCard';
import Paginator from './../components/Layout/Paginator'; 
import api from './../api/axios';

// IMPORT COMPONENT TỪ REACT-BOOTSTRAP
import { Container, Row, Col } from 'react-bootstrap';

export default function Home() {
  const [books, setBooks] = useState([]);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8; 

  useEffect(() => {
    api.get(`books/?page=${currentPage}`) 
      .then(response => {
        setBooks(response.data.results || response.data); 
        
        if (response.data.count) {
          setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
        }
      })
      .catch(error => console.error("Lỗi lấy danh sách sách:", error));
  }, [currentPage]);

  const handlePageChange = (pageNumber) => {
    setSearchParams({ page: pageNumber });
    window.scrollTo({ top: 400, behavior: 'smooth' }); 
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 pb-5">
        <HeroBanner />
        <SearchBar />
        
        {/* DÙNG CONTAINER THAY CHO <div className="container"> */}
        <Container style={{ marginTop: '60px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark m-0">Thư viện sách</h3>
          </div>

          {/* DÙNG ROW & COL CỦA BOOTSTRAP ĐỂ CHIA LƯỚI RESPONSIVE */}
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {books.map((book) => (
              <Col key={book.book_id || book.id}> 
                {/* Vì BookCard đã tự chứa Hook xử lý click mượn sách, ta chỉ cần truyền book vào */}
                <BookCard book={book} />
              </Col>
            ))}
          </Row>

          <div className="mt-4">
            <Paginator 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={handlePageChange} 
            />
          </div>
          
        </Container>
      </main>

      <Footer />
    </div>
  );
}