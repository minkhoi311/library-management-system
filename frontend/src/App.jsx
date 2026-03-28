import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
// import AdminPage from './pages/Admin/Admin';
// import CategoryPage from './pages/categories';
// import ReturnPage from './pages/return';
// import BorrowPage from './pages/borrow';
// import ReaderPage from './pages/ReaderPage';

import Home from './pages/Home'; 
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Trỏ đường dẫn mặc định (root) về trang Home */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      
        {/* <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />}>
          <Route path="categories" element={<CategoryPage />} />
          <Route path="return" element={<ReturnPage />} />
          <Route path="borrow" element={<BorrowPage />} />      
        </Route>
        <Route path="reader" element={<ReaderPage />} /> */}
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;