import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ListGroup, Badge, Spinner, Image } from 'react-bootstrap';
import API from '../../api/axios';

const CheckIn = () => {
    const [borrowId, setBorrowId] = useState('');
    const [condition, setCondition] = useState('GOOD');
    const [fineAmount, setFineAmount] = useState(0);
    // State mới để lưu ngày trả, mặc định là ngày hiện tại (YYYY-MM-DD)
    const [returnDate, setReturnDate] = useState(new Date().toISOString().split('T')[0]);
    const [detail, setDetail] = useState(null);
    const [msg, setMsg] = useState({ text: '', type: '', data: null });
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!borrowId) return;
        setLoading(true);
        setMsg({ text: '', type: '', data: null });
        try {
            const res = await API.get(`/borrow-records/${borrowId}/`);
            setDetail(res.data);
            if (res.data.status === 'RETURNED') {
                setMsg({ text: "Phiếu mượn này đã được hoàn trả trước đó.", type: 'warning' });
            }
        } catch (err) {
            setDetail(null);
            setMsg({ text: "Không tìm thấy mã phiếu này trong hệ thống!", type: 'danger' });
        } finally { setLoading(false); }
    };

    const handleReturn = async () => {
        setLoading(true);
        try {
            // Gửi cả fine và return_date lên backend sau này
            await API.put(`/borrow-records/${borrowId}/in/`, {
                condition: condition,
                fine: fineAmount,
                return_date: returnDate
            });

            const info = {
                title: detail.book?.title,
                reader: detail.reader_name || `ID #${detail.reader}`,
                stock: (detail.book?.avail_quantity || 0) + 1,
                date: returnDate
            };

            setMsg({
                text: `TRẢ SÁCH THÀNH CÔNG!`,
                type: 'success',
                data: info
            });

            setDetail(null);
            setBorrowId('');
        } catch (err) {
            setMsg({ text: "Lỗi: " + (err.response?.data?.detail || "Không thể thực hiện trả sách"), type: 'danger' });
        } finally { setLoading(false); }
    };

    return (
    <Container className="mt-4">
        <h2 className="bg-success text-white text-center fw-bold p-3 rounded mb-4 text-uppercase">
            Thu Hồi & Nhập Kho Sách
        </h2>

        {msg.text && (
            <Row className="justify-content-center">
                <Col lg={11}>
                        <Alert variant={msg.type} className="shadow-sm border-0 p-4 mb-4">
                            <h5 className="fw-bold">{msg.text}</h5>
                            {msg.data && (
                                <div className="mt-2 small">
                                    <div>• <strong>Sách:</strong> {msg.data.title}</div>
                                    <div>• <strong>Người trả:</strong> {msg.data.reader}</div>
                                    <div>• <strong>Ngày trả:</strong> {msg.data.date}</div>
                                    <div>• <strong>Số lượng hiện tại trong kho:</strong> <span className="text-success fw-bold">{msg.data.stock} cuốn</span></div>
                                </div>
                            )}
                        </Alert>
                    </Col>
                </Row>
            )}

            <Row className="justify-content-center">
                <Col lg={11}>
                    <Card className="shadow border-0 overflow-hidden">
                        <Row className="g-0">
                            <Col md={4} className="p-4 border-end bg-white">
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-bold text-muted small text-uppercase">Mã Phiếu Mượn (ID)</Form.Label>
                                    <div className="d-flex gap-2">
                                        <Form.Control size="lg" type="number" value={borrowId}
                                            onChange={e => setBorrowId(e.target.value)} placeholder="Ví dụ: 8" />
                                        <Button variant="success" onClick={handleSearch} disabled={loading}>
                                            {loading ? <Spinner size="sm" animation="border" /> : "TÌM"}
                                        </Button>
                                    </div>
                                </Form.Group>

                                {detail && detail.status !== 'RETURNED' && (
                                    <div className="mt-4 p-3 bg-light rounded border">
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-bold text-muted small text-uppercase">Tình trạng sách khi trả</Form.Label>
                                            <Form.Select value={condition} onChange={e => setCondition(e.target.value)}>
                                                <option value="NEW">Mới (Nguyên vẹn)</option>
                                                <option value="GOOD">Tốt (Bình thường)</option>
                                                <option value="WORN">Hơi cũ / Trầy xước</option>
                                                <option value="DAMAGED">Hư hỏng / Rách</option>
                                            </Form.Select>
                                        </Form.Group>

                                        {/* Ô hiển thị ngày trả */}
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-bold text-muted small text-uppercase">Ngày phạt</Form.Label>
                                            <Form.Control
                                                type="date"
                                                value={returnDate}
                                                onChange={e => setReturnDate(e.target.value)}
                                            />
                                        </Form.Group>

                                        {/* Ô hiển thị tiền phạt */}
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-bold text-danger small text-uppercase">Tiền phạt phát sinh (VNĐ)</Form.Label>
                                            <Form.Control
                                                type="number"
                                                value={fineAmount}
                                                onChange={e => setFineAmount(e.target.value)}
                                                className="fw-bold text-danger"
                                                placeholder="0"
                                            />
                                        </Form.Group>

                                        <Button variant="success" size="lg" className="w-100 fw-bold py-3 shadow-sm text-uppercase"
                                            onClick={handleReturn}>
                                            XÁC NHẬN NHẬP KHO
                                        </Button>
                                    </div>
                                )}
                            </Col>

                            <Col md={8} className="p-4 bg-light">
                                <h6 className="fw-bold text-muted small text-uppercase mb-3 border-bottom pb-2 text-center">Thông tin đối chiếu chi tiết</h6>
                                {detail ? (
                                    <Row className="align-items-center">
                                        <Col md={5} className="text-center border-end">
                                            <Image src={detail.book?.book_cover || 'https://via.placeholder.com/150x200'}
                                                className="mb-3 rounded shadow" style={{ width: '150px', height: '210px', objectFit: 'cover' }} />
                                            <Badge bg="info" className="d-block py-2 h6 text-uppercase">
                                                Mã sách: #{detail.book?.id || detail.book?.book_id || detail.book}
                                            </Badge>
                                        </Col>
                                        <Col md={7} className="ps-4">
                                            <ListGroup variant="flush" className="bg-transparent">
                                                <ListGroup.Item className="bg-transparent px-0 border-0">
                                                    <span className="text-muted small d-block">TÊN SÁCH:</span>
                                                    <span className="fw-bold text-primary h5">{detail.book?.title || "N/A"}</span>
                                                </ListGroup.Item>
                                                <ListGroup.Item className="bg-transparent px-0 border-0">
                                                    <span className="text-muted small d-block text-uppercase">Người mượn:</span>
                                                    <span className="fw-bold text-dark">ID: #{detail.reader} - {detail.reader_name || "Độc giả hệ thống"}</span>
                                                </ListGroup.Item>
                                                <ListGroup.Item className="bg-transparent px-0 border-0">
                                                    <span className="text-muted small d-block text-uppercase">Trạng thái hiện tại:</span>
                                                    <Badge bg={detail.status === 'RETURNED' ? 'success' : detail.status === 'OVERDUE' ? 'danger' : 'warning'} className="px-3 py-2">
                                                        {detail.status === 'RETURNED' ? "✅ ĐÃ HOÀN TRẢ" : detail.status === 'OVERDUE' ? "⚠️ QUÁ HẠN" : "📖 ĐANG MƯỢN"}
                                                    </Badge>
                                                </ListGroup.Item>
                                                <ListGroup.Item className="bg-transparent px-0 border-0 d-flex justify-content-between align-items-center">
                                                    <span className="text-muted small text-uppercase">Tồn kho hiện tại:</span>
                                                    <span className="fw-bold h3 text-success mb-0">{detail.book?.avail_quantity ?? 0}</span>
                                                </ListGroup.Item>
                                            </ListGroup>
                                        </Col>
                                    </Row>
                                ) : (
                                    <div className="h-100 d-flex flex-column align-items-center justify-content-center text-muted opacity-50 py-5">
                                        <p className="fst-italic text-center">Nhập mã phiếu mượn để thực hiện thu hồi sách.</p>
                                    </div>
                                )}
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CheckIn;