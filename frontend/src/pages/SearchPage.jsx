import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom'; // Dùng để đọc URL
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import SearchBar from './../components/Reader/SearchBar';
import BookCard from './../components/Reader/BookCard';
import Paginator from './../components/Layout/Paginator';
import api from './../api/axios';

export default function SearchPage() {
  // Hook này giúp đọc các tham số trên thanh địa chỉ (URL)
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Các State quản lý dữ liệu
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8;

  // Lấy các giá trị từ URL xuống (nếu không có thì mặc định là rỗng hoặc trang 1)
  const currentTitle = searchParams.get('title') || '';
  const currentCategory = searchParams.get('category') || '';
  const currentPage = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    setLoading(true);
    
    // Xây dựng đường link API linh hoạt dựa vào những gì người dùng tìm
    let apiUrl = `api/books/?page=${currentPage}`;
    
    if (currentTitle) {
      apiUrl += `&title=${encodeURIComponent(currentTitle)}`;
    }
    if (currentCategory && currentCategory !== 'all') {
      apiUrl += `&category=${currentCategory}`;
    }

    // Gọi API lấy sách
    api.get(apiUrl)
      .then(response => {
        setBooks(response.data.results || response.data);
        if (response.data.count) {
          setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
        } else {
          setTotalPages(1);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error("Lỗi khi tìm kiếm sách:", error);
        setLoading(false);
      });
      
  }, [currentTitle, currentCategory, currentPage]); // Gọi lại API mỗi khi URL thay đổi

  // Hàm chuyển trang: Cập nhật lại URL thay vì chỉ cập nhật State
  const handlePageChange = (newPage) => {
    // Giữ nguyên các tham số tìm kiếm cũ, chỉ đổi số trang
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 pb-5">
        {/* Vùng Header màu xanh nhỏ xíu để làm nền cho SearchBar */}
        <div className="bg-primary pt-5 pb-5">
          <div className="container text-center text-white">
            <h2 className="fw-bold">Tra Cứu Sách</h2>
          </div>
        </div>
        
        {/* Tái sử dụng lại thanh SearchBar */}
        <SearchBar />

        <div className="container" style={{ marginTop: '50px' }}>
          
          {/* Tiêu đề hiển thị kết quả */}
          <div className="mb-4">
            <h4 className="fw-bold text-dark mb-1">
              Kết quả tìm kiếm
              {currentTitle && <span className="text-primary"> "{currentTitle}"</span>}
            </h4>
            <p className="text-muted small">
              Hiển thị {books.length} kết quả trên trang này
            </p>
          </div>

          {/* Hiển thị hiệu ứng Đang tải hoặc Danh sách sách */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Đang tải...</span>
              </div>
            </div>
          ) : books.length > 0 ? (
            <>
              {/* Grid Sách */}
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                {books.map((book) => (
                  <div className="col" key={book.book_id || book.id}>
                    <BookCard book={book} />
                  </div>
                ))}
              </div>

              {/* Phân trang */}
              <Paginator 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={handlePageChange} 
              />
            </>
          ) : (
            // Giao diện khi không tìm thấy cuốn sách nào
            <div className="text-center py-5 bg-white rounded-4 shadow-sm">
              <div className="fs-1 mb-3">🕵️‍♂️</div>
              <h5 className="fw-bold text-secondary">Không tìm thấy cuốn sách nào phù hợp.</h5>
              <p className="text-muted">Bạn thử tìm với một từ khóa khác hoặc đổi danh mục xem sao nhé!</p>
              <Link to="/" className="btn btn-outline-primary mt-2 rounded-pill px-4">Về Trang chủ</Link>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}