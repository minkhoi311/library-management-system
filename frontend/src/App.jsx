
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute'; // Import component bảo vệ

import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import Profile from './pages/Profile';
import Admin from './pages/Admin/AdminPage';
import BorrowRuleConfig from './pages/Admin/BorrowRules';
import CategoryPage from './pages/Admin/CategoryManagement';
import ReportPage from './pages/Admin/Report'

import ScrollToTopButton from './components/Layout/ScrollToTopButton';

import Dashboard from './pages/Dashboard';
import SearchPage from './pages/SearchPage';
import BookDetail from './pages/BookDetail';
import Home from './pages/Home';
import About from './pages/About';

// Giả sử bạn sẽ có thêm các trang này sau
// import AdminDashboard from './pages/Admin/Dashboard';
// import LibrarianPage from './pages/Librarian/Manage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* --- ROUTES CÔNG KHAI --- */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* --- ROUTES CẦN ĐĂNG NHẬP (Mọi Role) --- */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          {/* --- ROUTES CHỈ DÀNH CHO ADMIN --- */}

          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <Admin />
            </ProtectedRoute>
          }>
            <Route path="borrow-rules" element={<BorrowRuleConfig />} />
            <Route path="categories" element={<CategoryPage />} />
            <Route path="reports" element={<ReportPage />} />
          </Route>


          {/* --- ROUTES DÀNH CHO THỦ THƯ (Librarian) --- */}
          {/* <Route path="/librarian/manage" element={
            <ProtectedRoute allowedRoles={['LIBRARIAN', 'ADMIN']}>
              <LibrarianPage />
            </ProtectedRoute>
          } />
          */}

          {/* Redirect nếu user vào trang không tồn tại */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
        <ScrollToTopButton />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;