
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import LoginPage from './pages/login';
import AdminPage from './pages/admin';
import CategoryPage from './pages/categories';
import ReturnPage from './pages/return';
import BorrowPage from './pages/borrow';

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

      </Routes>
    </BrowserRouter>
  );
}

export default App;