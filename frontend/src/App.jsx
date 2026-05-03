import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// --- CONTEXT & AUTH ---
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// --- LAYOUT ---
import ScrollToTopButton from './components/Layout/ScrollToTopButton';
import LibrarianTerminal from './pages/librarian/LibrarianTerminal';

// --- PUBLIC PAGES ---
import Home from './pages/Home';
import About from './pages/About';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import SearchPage from './pages/SearchPage';
import BookDetail from './pages/BookDetail';

// --- READER PAGES ---
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';

// --- ADMIN / LIBRARIAN PAGES ---
import DashboardHome from './pages/Admin/DashboardHome';
import AdminProfile from './pages/Admin/AdminProfile';

import CheckIn from "./pages/librarian/CheckIn";
import CheckOut from "./pages/librarian/CheckOut";

import BorrowRuleConfig from './pages/Admin/BorrowRules';
import CategoryPage from './pages/Admin/CategoryManagement';
import ReportPage from './pages/Admin/Report';
import ReservationPage from './pages/Librarian/ReservationPage';

// XÓA AdminPage VÌ ĐÃ GỘP VÀO DashboardHome

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          
          {/* =========================================
              1. ROUTES CÔNG KHAI
          ========================================= */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/book/:id" element={<BookDetail />} />

          {/* =========================================
              2. ROUTES ĐỘC GIẢ
          ========================================= */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/change-password" element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          } />

          {/* =========================================
              3. ROUTES ADMIN (Dùng DashboardHome làm gốc)
          ========================================= */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DashboardHome /> 
            </ProtectedRoute>
          }>
            <Route path="borrow-rules" element={<BorrowRuleConfig />} />
            <Route path="categories" element={<CategoryPage />} />
            <Route path="reports" element={<ReportPage />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>

          {/* =========================================
              4. ROUTES LIBRARIAN 
          ========================================= */}
        
          <Route path="/librarian" element={
            <ProtectedRoute allowedRoles={['LIBRARIAN']}>
              <DashboardHome /> 
            </ProtectedRoute>
          }>
            <Route path="reservations" element={<ReservationPage />} />
            <Route path="terminal" element={<LibrarianTerminal />} />
            <Route path="profile" element={<AdminProfile />} />

            <Route path="check-in" element={<CheckIn />} />
           <Route path="check-out" element={<CheckOut />} />

          </Route>

          {/* CATCH-ALL ROUTE */}
          <Route path="*" element={<Navigate to="/" replace />} />
          
        </Routes>
        <ScrollToTopButton />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;