//Home here
import React, { useState, useEffect } from 'react';
import Header from './../components/Layout/Header';
import Footer from './../components/Layout/Footer';
import HeroBanner from './../components/Reader/HeroBanner';
import SearchBar from './../components/Reader/SearchBar';
import BookCard from './../components/Reader/BookCard';
import api from './../api/axios'; // Import instance axios bạn đã tạo

export default function Home() {
  const [books, setBooks] = useState([]);
//     {
//       id: 1,
//       title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
//       author: 'Robert C. Martin',
//       status: 'available',
//       cover: 'https://images-na.ssl-images-amazon.com/images/I/41jEbK-jG+L._SX258_BO1,204,203,200_.jpg'
//     },
//     {
//       id: 2,
//       title: 'Đắc Nhân Tâm',
//       author: 'Dale Carnegie',
//       status: 'borrowed',
//       cover: 'https://salt.tikicdn.com/cache/w1200/ts/product/23/04/e7/8172c72e389b8ee4106517e4e16d412e.jpg'
//     },
//     {
//       id: 3,
//       title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
//       author: 'Erich Gamma',
//       status: 'available',
//       cover: 'https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX395_BO1,204,203,200_.jpg'
//     },
//     {
//       id: 4,
//       title: 'Nhà Giả Kim',
//       author: 'Paulo Coelho',
//       status: 'available',
//       cover: 'https://salt.tikicdn.com/cache/w1200/ts/product/45/3b/fc/aa81d0a534b45706ae1eee1e344e80d9.jpg'
//     },
//     {
//       id: 5,
//       title: 'Python Crash Course',
//       author: 'Eric Matthes',
//       status: 'borrowed',
//       cover: 'https://images-na.ssl-images-amazon.com/images/I/711j-fasXHL.jpg'
//     },
//     {
//       id: 6,
//       title: 'Marugoto: Japanese Language and Culture N4',
//       author: 'The Japan Foundation',
//       status: 'available',
//       cover: 'https://file.hstatic.net/1000216521/file/marugoto_n4_4085fec9183d470da15de4e58f001ef0_1024x1024.jpg'
//     }
//   ]);
    useEffect(() => {
        api.get('api/books/') 
        .then(response => {
            setBooks(response.data);
        })
        .catch(error => console.error(error));
    }, []);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      
      {/* Nội dung chính của trang */}
      <main className="flex-grow-1 pb-5">
        <HeroBanner />
        <SearchBar />

        {/* Danh sách sách nổi bật */}
        <div className="container" style={{ marginTop: '60px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-dark m-0">📚 Sách Mới Cập Nhật</h3>
            <button className="btn btn-link text-decoration-none">Xem tất cả ➜</button>
          </div>

          {/* Grid hiển thị sách: 1 cột (mobile), 2 cột (tablet), 4 cột (desktop) */}
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {books.map((book) => (
              <div className="col" key={book.id}>
                <BookCard book={book} />
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}