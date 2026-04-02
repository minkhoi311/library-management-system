import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Import hook bạn đã tạo

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth(); // Lấy thông tin user trực tiếp từ Context

  // kt dăng nhập
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // kt role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}