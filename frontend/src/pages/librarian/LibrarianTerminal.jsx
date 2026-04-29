import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ListGroup, Spinner } from 'react-bootstrap';
import API from '../../api/axios';

const LibrarianTerminal = () => {
    // State cho Check-out
    const [checkout, setCheckout] = useState({ userId: '', bookId: '' });
    // State cho Check-in
    const [borrowId, setBorrowId] = useState('');
    const [borrowDetail, setBorrowDetail] = useState(null); // Lưu thông tin phiếu mượn để đối chiếu

    // State quản lý trạng thái hiển thị
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState({ text: '', type: '' });

    // --- XỬ LÝ CHO MƯỢN (CHECK-OUT) ---
    const handleCheckout = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await API.post('/borrow-records/', {
                user: checkout.userId,
                book: checkout.bookId,
                status: 'BORROWED'
            });
            setMsg({ text: `Thành công: Đã cho mượn cuốn sách mã số ${checkout.bookId}`, type: 'success' });
            setCheckout({ userId: '', bookId: '' });
        } catch (err) {
            setMsg({ text: "Lỗi Check-out: " + JSON.stringify(err.response?.data), type: 'danger' });
        } finally { setLoading(false); }
    };

    // XỬ LÝ TÌM KIẾM THÔNG TIN PHIẾU
    const fetchBorrowInfo = async () => {
        if (!borrowId) return;
        setLoading(true);
        try {
            const res = await API.get(`/borrow-records/${borrowId}/`);
            setBorrowDetail(res.data);
            setMsg({ text: "Đã tìm thấy thông tin phiếu mượn.", type: 'info' });
        } catch (err) {
            setBorrowDetail(null);
            setMsg({ text: "Không tìm thấy mã phiếu mượn này!", type: 'danger' });
        } finally { setLoading(false); }
    };

    // XỬ LÝ XÁC NHẬN TRẢ
    const handleCheckin = async () => {
        setLoading(true);
        try {
            await API.patch(`/borrow-records/${borrowId}/`, {
                status: 'RETURNED',
                return_date: new Date().toISOString().split('T')[0]
            });
            setMsg({ text: " Đã xác nhận trả sách và cập nhật kho thành công!", type: 'success' });
            setBorrowId('');
            setBorrowDetail(null);
        } catch (err) {
            setMsg({ text: " Lỗi khi cập nhật trạng thái trả!", type: 'danger' });
        } finally { setLoading(false); }
    };

    return (
        <Container className="py-5" style={{ minHeight: '80vh' }}>
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">QUẦY THỦ THƯ</h1>
                <p className="text-muted">Hệ thống xử lý mượn/trả sách tại quầy</p>
            </div>

            {msg.text && (
                <Alert variant={msg.type} className="text-center shadow-sm" dismissible onClose={() => setMsg({text:'', type:''})}>
                    {msg.text}
                </Alert>
            )}

            <Row className="justify-content-center g-4">
                {/* KHỐI XUẤT SÁCH (CHECK-OUT) */}
                <Col lg={5}>
                    <Card className="shadow-lg border-0 h-100">
                        <Card.Header className="bg-primary text-white py-3">
                            <h5 className="mb-0 text-center">CHO MƯỢN SÁCH</h5>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <Form onSubmit={handleCheckout}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-bold text-uppercase">ID Độc Giả</Form.Label>
                                    <Form.Control type="number" placeholder="Nhập mã độc giả..." required
                                        value={checkout.userId} onChange={e => setCheckout({...checkout, userId: e.target.value})} />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="small fw-bold text-uppercase">ID Sách</Form.Label>
                                    <Form.Control type="number" placeholder="Nhập mã sách..." required
                                        value={checkout.bookId} onChange={e => setCheckout({...checkout, bookId: e.target.value})} />
                                </Form.Group>
                                <Button variant="primary" type="submit" className="w-100 fw-bold py-2" disabled={loading}>
                                    {loading ? <Spinner size="sm" animation="border" /> : "XÁC NHẬN CHO MƯỢN"}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                {/* KHỐI THU SÁCH (CHECK-IN) */}
                <Col lg={5}>
                    <Card className="shadow-lg border-0 h-100">
                        <Card.Header className="bg-success text-white py-3">
                            <h5 className="mb-0 text-center">NHẬN TRẢ SÁCH</h5>
                        </Card.Header>
                        <Card.Body className="p-4 d-flex flex-column">
                            <Form.Group className="mb-3">
                                <Form.Label className="small fw-bold text-uppercase">Mã Phiếu Mượn (ID)</Form.Label>
                                <div className="d-flex gap-2">
                                    <Form.Control type="number" placeholder="Nhập ID phiếu..." value={borrowId}
                                        onChange={e => setBorrowId(e.target.value)} />
                                    <Button variant="outline-success" onClick={fetchBorrowInfo} disabled={loading || !borrowId}>Tìm</Button>
                                </div>
                            </Form.Group>

                            {/* BẢNG THÔNG TIN ĐỐI CHIẾU */}
                            <div className="flex-grow-1 mb-4">
                                {borrowDetail ? (
                                    <ListGroup variant="flush" className="border rounded small bg-light">
                                        <ListGroup.Item className="bg-light"><strong>Sách:</strong> {borrowDetail.book_title || `Mã #${borrowDetail.book}`}</ListGroup.Item>
                                        <ListGroup.Item className="bg-light"><strong>Người mượn:</strong> {borrowDetail.user_name || `Mã #${borrowDetail.user}`}</ListGroup.Item>
                                        <ListGroup.Item className="bg-light"><strong>Ngày mượn:</strong> {new Date(borrowDetail.borrow_date).toLocaleDateString('vi-VN')}</ListGroup.Item>
                                        <ListGroup.Item className="bg-light text-danger"><strong>Hạn trả:</strong> {new Date(borrowDetail.due_date).toLocaleDateString('vi-VN')}</ListGroup.Item>
                                    </ListGroup>
                                ) : (
                                    <div className="text-center text-muted border rounded p-4 border-dashed" style={{ borderStyle: 'dashed' }}>
                                        Chưa có thông tin phiếu mượn
                                    </div>
                                )}
                            </div>

                            <Button variant="success" className="w-100 fw-bold py-2" onClick={handleCheckin}
                                disabled={loading || !borrowDetail || borrowDetail.status === 'RETURNED'}>
                                {loading ? <Spinner size="sm" animation="border" /> : "XÁC NHẬN TRẢ SÁCH"}
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default LibrarianTerminal;