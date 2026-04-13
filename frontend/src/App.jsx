import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// --- CONTEXT & AUTH ---
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// --- LAYOUT ---
import ScrollToTopButton from './components/Layout/ScrollToTopButton';

// --- PUBLIC PAGES (Ai cũng xem được) ---
import Home from './pages/Home';
import About from './pages/About';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import SearchPage from './pages/SearchPage';
import BookDetail from './pages/BookDetail';

// --- READER PAGES (Yêu cầu đăng nhập) ---
import Profile from './pages/Profile';
import ReaderBorrow from './pages/ReaderBorrow'; 
import Reservations from './pages/Reservations';

// --- ADMIN PAGES (Yêu cầu quyền ADMIN / LIBRARIAN) ---
import AdminPage from './pages/Admin/AdminPage'; 
import BorrowRuleConfig from './pages/Admin/BorrowRules';
import CategoryPage from './pages/Admin/CategoryManagement';
import ReportPage from './pages/Admin/Report';
import ReturnPage from './pages/Admin/Return';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          
          {/* =========================================
              1. ROUTES CÔNG KHAI (PUBLIC)
          ========================================= */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/book/:id" element={<BookDetail />} />

          {/* =========================================
              2. ROUTES DÀNH CHO MỌI ĐỘC GIẢ (CẦN ĐĂNG NHẬP)
          ========================================= */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/reservations" element={
            <ProtectedRoute>
              <Reservations />
            </ProtectedRoute>
          } />
          <Route path="/borrow/:id" element={
            <ProtectedRoute>
              <ReaderBorrow />
            </ProtectedRoute>
          } />

          {/* =========================================
              3. ROUTES QUẢN TRỊ (ADMIN & LIBRARIAN)
                 Sử dụng Outlet để render trang con
          ========================================= */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ADMIN', 'LIBRARIAN']}>
              <AdminPage />
            </ProtectedRoute>
          }>
            <Route path="borrow-rules" element={<BorrowRuleConfig />} />
            <Route path="categories" element={<CategoryPage />} />
            <Route path="reports" element={<ReportPage />} />
            {/* Nếu cần route trả sách, bạn có thể mở comment ở dưới */}
            {/* <Route path="return" element={<ReturnPage />} /> */}
          </Route>

          {/* =========================================
              4. CATCH-ALL ROUTE (Lỗi 404)
                 Tự động chuyển về trang chủ nếu nhập sai link
          ========================================= */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
        
        <ScrollToTopButton />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;