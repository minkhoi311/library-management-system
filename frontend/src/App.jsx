
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import LoginPage from './pages/login';
import AdminPage from './pages/admin';
import CategoryPage from './pages/categories';
import ReturnPage from './pages/return';
import BorrowPage from './pages/borrow';
import ReaderPage from './pages/ReaderPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        {/* 👇 FIX Ở ĐÂY */}
        <Route path="/admin" element={<AdminPage />}>
          <Route path="categories" element={<CategoryPage />} />
          <Route path="return" element={<ReturnPage />} />
          <Route path="borrow" element={<BorrowPage />} />      
        </Route>
          <Route path="reader" element={<ReaderPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;