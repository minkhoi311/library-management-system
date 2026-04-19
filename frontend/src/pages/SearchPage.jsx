import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import SearchBar from './../components/Reader/SearchBar';
import BookCard from './../components/Reader/BookCard';
import Paginator from './../components/Layout/Paginator';
import Spinner from '../components/Layout/Spinner';
import api from './../api/axios';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8;

  const currentTitle = searchParams.get('title') || '';
  const currentCategory = searchParams.get('category') || '';
  const currentPage = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    setLoading(true);
    let apiUrl = `books/?page=${currentPage}`;
    
    if (currentTitle) apiUrl += `&title=${encodeURIComponent(currentTitle)}`;
    if (currentCategory && currentCategory !== 'all') apiUrl += `&category=${currentCategory}`;

    api.get(apiUrl)
      .then(response => {
        setBooks(response.data.results || response.data);
        setTotalPages(response.data.count ? Math.ceil(response.data.count / PAGE_SIZE) : 1);
      })
      .catch(error => console.error("Lỗi khi tìm kiếm sách:", error))
      .finally(() => setLoading(false));
  }, [currentTitle, currentCategory, currentPage]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 pb-5">
        <div className="bg-primary pt-5 pb-5">
          <Container className="text-center text-white">
            <h2 className="fw-bold">Tra Cứu Sách</h2>
          </Container>
        </div>
        
        <SearchBar />

        <Container style={{ marginTop: '50px' }}>
          <div className="mb-4">
            <h4 className="fw-bold text-dark mb-1">
              Kết quả tìm kiếm
              {currentTitle && <span className="text-primary"> "{currentTitle}"</span>}
            </h4>
            <p className="text-muted small">Hiển thị {books.length} kết quả trên trang này</p>
          </div>

          {loading ? (
            <Spinner />
          ) : books.length > 0 ? (
            <>
              <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {books.map((book) => (
                  <Col key={book.book_id || book.id}>
                    <BookCard book={book} />
                  </Col>
                ))}
              </Row>

              <Paginator currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm">
              <div className="fs-1 mb-3">🕵️‍♂️</div>
              <h5 className="fw-bold text-secondary">Không tìm thấy cuốn sách nào phù hợp.</h5>
              <p className="text-muted">Bạn thử tìm với một từ khóa khác hoặc đổi danh mục xem sao nhé!</p>
              <Button as={Link} to="/" variant="outline-primary" className="mt-2 rounded-pill px-4">Về Trang chủ</Button>
            </div>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  );
}