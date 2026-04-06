import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Import AuthProvider từ file context bạn đã tạo
import { AuthProvider } from './context/AuthContext'; 
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import Profile from './pages/Profile';
import ScrollToTopButton from './components/Layout/ScrollToTopButton';
import SearchPage from './pages/SearchPage';
import BookDetail from './pages/BookDetail';


import Home from './pages/Home'; 
import About from './pages/About';

function App() {
  return (
    // Bọc toàn bộ BrowserRouter vào bên trong AuthProvider
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Trỏ đường dẫn mặc định (root) về trang Home */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/book/:id" element={<BookDetail />} />

        
          {/* <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminPage />}>
            <Route path="categories" element={<CategoryPage />} />
            <Route path="return" element={<ReturnPage />} />
            <Route path="borrow" element={<BorrowPage />} />      
          </Route>
          <Route path="reader" element={<ReaderPage />} /> */}
          
        </Routes>
        <ScrollToTopButton />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;