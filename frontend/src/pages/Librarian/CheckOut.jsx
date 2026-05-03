import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Image, Spinner, Badge } from 'react-bootstrap';
import API from '../../api/axios';

const CheckOut = () => {
    const [data, setData] = useState({ userId: '', bookId: '' });
    const [bookInfo, setBookInfo] = useState(null);
    const [userInfo, setUserInfo] = useState(null);
    const [errors, setErrors] = useState({ user: '', book: '' });
    const [msg, setMsg] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    const handleUserLookup = async (id) => {
        if (!id) { setUserInfo(null); setErrors(p => ({...p, user: ''})); return; }
        try {
            const res = await API.get(`/users/${id}/current-user/`);
            setUserInfo(res.data);
            setErrors(p => ({...p, user: ''}));
        } catch (err) {
            setUserInfo(null);
            setErrors(p => ({...p, user: 'ID độc giả không tồn tại!'}));
        }
    };

    const handleBookLookup = async (id) => {
        if (!id) { setBookInfo(null); setErrors(p => ({...p, book: ''})); return; }
        try {
            const res = await API.get(`/books/${id}/`);
            setBookInfo(res.data);
            setErrors(p => ({...p, book: ''}));
        } catch (err) {
            setBookInfo(null);
            setErrors(p => ({...p, book: 'ID sách không tồn tại!'}));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg({ text: '', type: '' });
        try {
            const payload = {
                reader_id: parseInt(data.userId),
                book_id: parseInt(data.bookId)
            };
            await API.post('/borrow-records/out/', payload);
            setMsg({ text: "Cho mượn thành công!", type: 'success' });
            setData({ userId: '', bookId: '' });
            setBookInfo(null); setUserInfo(null);
        } catch (err) {
            const detail = err.response?.data?.detail || "Lỗi khi tạo lệnh mượn.";
            setMsg({ text: `${detail}`, type: 'danger' });
        } finally { setLoading(false); }
    };

    const canBorrow = userInfo && bookInfo && Number(bookInfo.avail_quantity) > 0;

  return (
    <Container className="mt-4">
        {/* Banner tiêu đề đồng bộ với ReservationPage */}
        <h2 className="bg-success text-white text-center fw-bold p-3 rounded mb-4 text-uppercase">
            Trang Mượn Sách
        </h2>

        {/* Căn giữa Alert thông báo */}
        <Row className="justify-content-center mb-2">
                <Col lg={10}>
                    {msg.text && <Alert variant={msg.type} dismissible className="shadow-sm">{msg.text}</Alert>}
                </Col>
            </Row>

            {/* Sử dụng justify-content-center để đưa toàn bộ nội dung vào giữa */}
            <Row className="g-4 justify-content-center">
                <Col lg={5}>
                    <Card className="border-0 shadow-sm p-4 h-100">
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-4">
                                <Form.Label className="fw-bold small">ID ĐỘC GIẢ</Form.Label>
                                <Form.Control size="lg" type="number" value={data.userId} isInvalid={!!errors.user}
                                    placeholder="Nhập ID (Ví dụ: 55)"
                                    onChange={e => {
                                        setData({...data, userId: e.target.value});
                                        handleUserLookup(e.target.value);
                                    }} required />
                                <Form.Control.Feedback type="invalid">{errors.user}</Form.Control.Feedback>
                            </Form.Group>
                            <Form.Group className="mb-4">
                                <Form.Label className="fw-bold small">ID SÁCH</Form.Label>
                                <Form.Control size="lg" type="number" value={data.bookId} isInvalid={!!errors.book}
                                    placeholder="Nhập mã sách..."
                                    onChange={e => {
                                        setData({...data, bookId: e.target.value});
                                        handleBookLookup(e.target.value);
                                    }} required />
                                <Form.Control.Feedback type="invalid">{errors.book}</Form.Control.Feedback>
                            </Form.Group>
                            <Button variant={canBorrow ? "primary" : "secondary"} size="lg" type="submit" className="w-100 fw-bold"
                                disabled={loading || !canBorrow}>
                                {loading ? <Spinner size="sm" animation="border" /> : "XÁC NHẬN CHO MƯỢN"}
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col lg={5}>
                    <Card className="border-0 shadow-sm h-100 p-4">
                        <h6 className="text-uppercase text-secondary small fw-bold mb-4 border-bottom pb-2">Đối chiếu thông tin </h6>
                        <div className="mb-3 p-3 border rounded">
                            <small className="text-muted d-block mb-2">ĐỘC GIẢ:</small>
                            {userInfo ? (
                                <div className="d-flex align-items-center">
                                    <Image src={userInfo.avatar || 'https://via.placeholder.com/50'} roundedCircle width="50" height="50" className="me-3 border" />
                                    <div><div className="fw-bold">{userInfo.full_name}</div><div className="small text-muted">{userInfo.email}</div></div>
                                </div>
                            ) : <span className="text-muted fst-italic small">Chưa có dữ liệu...</span>}
                        </div>
                        <div className="p-3 border rounded">
                            <small className="text-muted d-block mb-2">SÁCH:</small>
                            {bookInfo ? (
                                <div className="d-flex align-items-center">
                                    <Image src={bookInfo.book_cover} width="45" height="65" className="me-3 rounded shadow-sm" />
                                    <div><div className="fw-bold text-primary">{bookInfo.title}</div><Badge bg="info">Kho: {bookInfo.avail_quantity}</Badge></div>
                                </div>
                            ) : <span className="text-muted fst-italic small">Chưa có dữ liệu...</span>}
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CheckOut;