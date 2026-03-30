import React, { useState, useEffect } from 'react';
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import HeroBanner from './../components/Reader/HeroBanner';
import SearchBar from './../components/Reader/SearchBar';
import BookCard from './../components/Reader/BookCard';
import Paginator from './../components/Layout/Paginator'; // Import Paginator mới tạo
import api from './../api/axios';

export default function Home() {
  const [books, setBooks] = useState([]);
  
  // Các state mới cho phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8; // Phải khớp với PAGE_SIZE trong Django settings

  useEffect(() => {
    // Thêm tham số ?page= vào URL để gọi đúng trang
    api.get(`api/books/?page=${currentPage}`) 
      .then(response => {
        // LƯU Ý: Khi dùng Pagination của DRF, dữ liệu mảng nằm trong response.data.results
        setBooks(response.data.results || response.data); 
        
        // Tính tổng số trang (count là tổng số sách trong DB do Django trả về)
        if (response.data.count) {
          setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
        }
      })
      .catch(error => console.error("Lỗi lấy danh sách sách:", error));
  }, [currentPage]); // Re-run effect này mỗi khi currentPage thay đổi

  // Hàm xử lý khi người dùng bấm chuyển trang
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Tùy chọn: Cuộn mượt mà lên phần Danh sách sách khi chuyển trang
    window.scrollTo({ top: 400, behavior: 'smooth' }); 
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      <main className="flex-grow-1 pb-5">
        <HeroBanner />
        <SearchBar />

        <div className="container" style={{ marginTop: '60px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark m-0">📚 Sách Mới Cập Nhật</h3>
            <button className="btn btn-link text-decoration-none">Xem tất cả ➜</button>
          </div>

          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {books.map((book) => (
              // Nhớ đổi thành book_id cho khớp với CSDL của bạn
              <div className="col" key={book.book_id || book.id}> 
                <BookCard book={book} />
              </div>
            ))}
          </div>

          {/* CHÈN COMPONENT PHÂN TRANG VÀO ĐÂY */}
          <Paginator 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
          
        </div>
      </main>

      <Footer />
    </div>
  );
}