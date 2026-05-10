import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import Paginator from '../../components/Layout/Paginator';
import { Container, Table, Button, Badge, Alert, Spinner } from 'react-bootstrap';

export default function OnlineBorrowPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const [totalPages, setTotalPages] = useState(1);
  const PAGE_SIZE = 10;

  useEffect(() => {
    fetchRecords(`borrow-records/?status=UNBORROW&page=${currentPage}`);
  }, [currentPage]);

  const fetchRecords = async (url) => {
    setLoading(true);
    try {
      const response = await api.get(url);
      setRecords(response.data.results || response.data);
      if (response.data.count) {
        setTotalPages(Math.ceil(response.data.count / PAGE_SIZE));
      }
    } catch (error) {
      console.error("Lỗi tải danh sách mượn online:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (pageNumber) => {
    setSearchParams({ page: pageNumber });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApprove = async (record) => {
    if (!window.confirm('Xác nhận duyệt và giao sách cho đơn này?')) return;
    
    const readerId = record.reader;
    const bookId = record.book?.book_id;

    console.log("Xác nhận duyệt đơn:", { reader_id: readerId, book_id: bookId });

    try {
      await api.post('borrow-records/out/', {
        reader_id: readerId,
        book_id: bookId
      });
      setMessage({ type: 'success', text: 'Duyệt đơn và giao sách thành công!' });
      fetchRecords(`borrow-records/?status=UNBORROW&page=${currentPage}`);
    } catch (error) {
      const errData = error.response?.data;
      const errorText = errData?.detail || errData?.book_id?.[0] || errData?.reader_id?.[0] || 'Có lỗi xảy ra khi duyệt.';
      setMessage({ type: 'danger', text: errorText });
    }
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString('vi-VN');

  return (
    <Container className="mt-4">
      <h2 className="bg-info text-dark text-center fw-bold p-3 rounded mb-4">
        THỦ THƯ - DUYỆT ĐƠN MƯỢN ONLINE
      </h2>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ type: '', text: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      {loading ? (
        <div className="text-center py-5"><Spinner animation="border" variant="info" /></div>
      ) : (
        <>
          <Table bordered hover responsive className="bg-white shadow-sm">
            <thead className="table-light">
              <tr>
                <th>Mã Đơn</th>
                <th>Sách</th>
                <th>Độc giả (ID)</th>
                <th>Ngày yêu cầu</th>
                <th>Trạng thái</th>
                <th className="text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map(res => (
                  <tr key={res.record_id}>
                    <td className="align-middle fw-bold text-secondary">#{res.record_id}</td>
                    <td className="align-middle fw-medium text-primary">
                      {res.book?.title} <br/>
                      <small className="text-muted">Kho còn: {res.book?.avail_quantity}</small>
                    </td>
                    <td className="align-middle">ID Độc giả: #{res.reader}</td>
                    <td className="align-middle">{formatDate(res.borrow_date)}</td>
                    <td className="align-middle">
                      <Badge bg="warning" text="dark">Chờ giao sách</Badge>
                    </td>
                    <td className="align-middle text-center">
                      <Button 
                        variant="success" 
                        size="sm" 
                        className="fw-bold px-3" 
                        onClick={() => handleApprove(res)}
                      >
                         Duyệt & Giao sách
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    <div className="fs-1 mb-2">☕</div>
                    Chưa có đơn yêu cầu mượn sách online nào.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          {totalPages > 1 && (
            <Paginator 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={handlePageChange} 
            />
          )}
        </>
      )}
    </Container>
  );
}