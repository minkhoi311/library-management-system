import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const useReserveBook = () => {
  const navigate = useNavigate();
  const [isReserving, setIsReserving] = useState(false);
  const [reserveMessage, setReserveMessage] = useState(null);

  const handleReserveBook = async (bookId) => {
    if (!localStorage.getItem('access_token')) {
      alert("Bạn cần đăng nhập để sử dụng tính năng Đặt trước sách.");
      navigate('/login');
      return;
    }

    setIsReserving(true);
    setReserveMessage(null);

    try {
      await api.post('reservations/', { book_id: Number(bookId) });
      setReserveMessage({ variant: 'success', text: 'Đặt trước thành công! Vui lòng chờ thủ thư xác nhận.' });
    } catch (error) {
      const errorMsg = error.response?.data?.book_id?.[0] || error.response?.data?.non_field_errors?.[0] || "Không thể đặt trước. Vui lòng thử lại.";
      setReserveMessage({ variant: 'danger', text: errorMsg });
    } finally {
      setIsReserving(false);
    }
  };

  return { isReserving, reserveMessage, setReserveMessage, handleReserveBook };
};