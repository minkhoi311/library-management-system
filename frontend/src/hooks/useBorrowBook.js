import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const useBorrowBook = () => {
  const navigate = useNavigate();
  const [isBorrowing, setIsBorrowing] = useState(false);
  const [borrowMessage, setBorrowMessage] = useState(null);

  const handleRequestBorrow = async (bookId) => {
    if (!localStorage.getItem('access_token')) {
      alert("Bạn cần đăng nhập để đặt mượn sách.");
      navigate('/login');
      return;
    }

    setIsBorrowing(true);
    setBorrowMessage(null);

    try {
      await api.post('borrow-records/request_borrow/', { book_id: Number(bookId) });
      setBorrowMessage({ variant: 'success', text: 'Gửi yêu cầu mượn thành công! Vui lòng chờ thủ thư xác nhận.' });
    } catch (error) {
      const errorMsg = error.response?.data?.book_id?.[0] || error.response?.data?.non_field_errors?.[0] || "Không thể đặt mượn. Vui lòng thử lại.";
      setBorrowMessage({ variant: 'danger', text: errorMsg });
    } finally {
      setIsBorrowing(false);
    }
  };

  return { isBorrowing, borrowMessage, setBorrowMessage, handleRequestBorrow };
};