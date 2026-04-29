import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import Paginator from '../../components/Layout/Paginator';
import { Container, Table, Button, Badge, Alert, Spinner } from 'react-bootstrap';

export default function ReservationPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 10;

  useEffect(() => {
    fetchReservations(`/reservations/?page=${currentPage}`);
  }, [currentPage]);

  const fetchReservations = async (url) => {
    setLoading(true);
    try {
      const response = await api.get(url);
      setReservations(response.data.results || response.data);
      if (response.data.count) {
        setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
      }
    } catch (error) {
      console.error("Lỗi tải danh sách đặt trước:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (pageNumber) => {
    setSearchParams({ page: pageNumber });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // DUYỆT ĐƠN -> CHUYỂN THÀNH FULFILLED
  const handleApprove = async (id) => {
    if (!window.confirm('Xác nhận duyệt đơn đặt trước này?')) return;
    try {
      await api.patch(`/reservations/${id}/`, { status: 'FULFILLED' });
      setMessage({ type: 'success', text: 'Xử lý đơn thành công!' });
      fetchReservations(`/reservations/?page=${currentPage}`);
    } catch (error) {
      setMessage({ type: 'danger', text: error.response?.data?.status?.[0] || 'Có lỗi xảy ra khi duyệt.' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa/từ chối đơn này?')) return;
    try {
      await api.delete(`/reservations/${id}/`);
      setMessage({ type: 'success', text: 'Hủy đơn thành công!' });
      fetchReservations(`/reservations/?page=${currentPage}`);
    } catch (error) {
      setMessage({ type: 'danger', text: error.response?.data?.detail || 'Không thể hủy đơn này.' });
    }
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString('vi-VN');

  return (
    <Container className="mt-4">
      <h2 className="bg-success text-white text-center fw-bold p-3 rounded mb-4">
        THỦ THƯ - QUẢN LÝ ĐẶT TRƯỚC
      </h2>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      {loading ? (
        <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>
      ) : (
        <>
          <Table bordered hover responsive className="bg-white shadow-sm">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Sách</th>
                <th>Độc giả</th>
                <th>Ngày đặt</th>
                <th>Trạng thái</th>
                <th className="text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length > 0 ? (
                reservations.map(res => (
                  <tr key={res.reservation_id}>
                    <td className="align-middle">{res.reservation_id}</td>
                    <td className="align-middle fw-medium text-primary">{res.book_title}</td>
                    <td className="align-middle">{res.reader_name}</td>
                    <td className="align-middle">{formatDate(res.reserve_date)}</td>
                    <td className="align-middle">
                      {res.status === 'PENDING' ? (
                        <Badge bg="warning" text="dark">Chờ xử lý</Badge>
                      ) : (
                        <Badge bg="secondary">Đã duyệt</Badge>
                      )}
                    </td>
                    <td className="align-middle text-center">
                      {res.status === 'PENDING' && (
                        <>
                          <Button variant="success" size="sm" className="me-2 fw-medium" onClick={() => handleApprove(res.reservation_id)}>
                            Duyệt
                          </Button>
                          <Button variant="danger" size="sm" className="fw-medium" onClick={() => handleDelete(res.reservation_id)}>
                            Từ chối
                          </Button>
                        </>
                      )}
                      {res.status !== 'PENDING' && <span className="text-muted small">Đã xử lý</span>}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">Không có đơn đặt trước nào.</td>
                </tr>
              )}
            </tbody>
          </Table>

          <Paginator 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        </>
      )}
    </Container>
  );
}