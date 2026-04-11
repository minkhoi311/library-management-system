import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import HeroBanner from '../../components/Reader/HeroBanner';
import SearchBar from '../../components/Reader/SearchBar';
import BookCard from '../../components/Reader/BookCard';
import Paginator from '../../components/Layout/Paginator';
import api from '../../api/axios';

export default function AdminPage() {
    console.log("Admin render");
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 8;

  const location = useLocation();

  // Kiểm tra xem có đang ở trang gốc /admin hay không
  const isExactAdminRoot = location.pathname === "/admin" || location.pathname === "/admin/";

  useEffect(() => {
    // Chỉ gọi API lấy sách nếu đang ở trang chủ Admin
    if (isExactAdminRoot) {
      api.get(`api/books/?page=${currentPage}`)
        .then(response => {
          setBooks(response.data.results || response.data);
          if (response.data.count) {
            setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
          }
        })
        .catch(error => console.error("Lỗi lấy danh sách sách Admin:", error));
    }
  }, [currentPage, isExactAdminRoot]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">

      <Header />

      <main className="flex-grow-1 pb-5">
        {isExactAdminRoot ? (

          <>
            <HeroBanner />
            <SearchBar />

            <div className="container" style={{ marginTop: '60px' }}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold text-dark m-0">📚 Quản lý danh sách sách</h3>
                <button className="btn btn-primary fw-bold">+ Thêm sách mới</button>
              </div>

              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                {books.map((book) => (
                  <div className="col" key={book.book_id || book.id}>
                    <BookCard book={book} />
                  </div>
                ))}
              </div>

              <Paginator
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </>
        ) : (
          /* --- PHẦN THÂN CHO CÁC CHỨC NĂNG CON */
          <div className="container mt-4">
            <Outlet />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}