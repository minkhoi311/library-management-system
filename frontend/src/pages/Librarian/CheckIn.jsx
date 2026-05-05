import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ListGroup, Badge, Spinner, Image } from 'react-bootstrap';
import API from '../../api/axios';

const CheckIn = () => {
    const [borrowId, setBorrowId] = useState('');
    const [condition, setCondition] = useState('GOOD');
    const [detail, setDetail] = useState(null);
    const [msg, setMsg] = useState({ text: '', type: '', data: null });
    const [loading, setLoading] = useState(false);
    
    // State chứa mức phạt 
    const [finePerDay, setFinePerDay] = useState(5000);
    const [calculatedFine, setCalculatedFine] = useState(0);

    // Tính toán phụ phí dựa trên tình trạng
    let conditionFine = 0;
    if (condition === 'WORN') conditionFine = 10000;
    if (condition === 'DAMAGED') conditionFine = 50000;

    // Tổng tiền = Tiền trễ hạn + Tiền hư hỏng
    let totalFine = calculatedFine + conditionFine;

    useEffect(() => {
        API.get('rules/') 
           .then(res => {
               if (res.data && res.data.fine_per_day) {
                   setFinePerDay(Number(res.data.fine_per_day));
               }
           })
           .catch(() => console.error("Không lấy được quy định, dùng mức phạt mặc định 5000đ"));
    }, []);

    const handleSearch = async () => {
        if (!borrowId) return;
        setLoading(true);
        setMsg({ text: '', type: '', data: null });
        setCondition('GOOD'); 
        setCalculatedFine(0);
        
        try {
            const res = await API.get(`borrow-records/${borrowId}/`);
            const record = res.data;
            setDetail(record);
            
            if (record.status === 'RETURNED') {
                setMsg({ text: "Phiếu mượn này đã được hoàn trả trước đó.", type: 'warning' });
            } else {
                const due = new Date(record.due_date);
                const now = new Date();
                
                const dueDateOnly = new Date(due.getFullYear(), due.getMonth(), due.getDate());
                const todayOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                // Nếu ngày hôm nay > ngày hết hạn => Bị trễ
                if (todayOnly > dueDateOnly) {
                    const diffTime = todayOnly.getTime() - dueDateOnly.getTime();
                    const overdueDays = Math.round(diffTime / (1000 * 3600 * 24)); 
                    const fine = overdueDays * finePerDay;
                    
                    setCalculatedFine(fine); // Gán tiền phạt lên giao diện
                } else {
                    setCalculatedFine(0);
                }
            }
        } catch (err) {
            setDetail(null);
            setMsg({ text: "Không tìm thấy mã phiếu này trong hệ thống!", type: 'danger' });
        } finally { 
            setLoading(false); 
        }
    };

    const handleReturn = async () => {
        setLoading(true);
        try {
            await API.put(`borrow-records/${borrowId}/in/`, {
                condition: condition
            });

            // SỬA: Đưa toàn bộ chi tiết tiền phạt vào biên lai
            const info = {
                title: detail.book?.title,
                reader: detail.reader_name || `ID #${detail.reader}`,
                stock: (detail.book?.avail_quantity || 0) + 1,
                date: new Date().toLocaleDateString('vi-VN'),
                baseFine: calculatedFine,
                conditionFine: conditionFine,
                totalFine: totalFine
            };

            setMsg({
                text: `TRẢ SÁCH THÀNH CÔNG!`,
                type: 'success',
                data: info
            });

            setDetail(null);
            setBorrowId('');
            setCondition('GOOD');
            setCalculatedFine(0);
        } catch (err) {
            setMsg({ text: "Lỗi: " + (err.response?.data?.detail || "Không thể thực hiện trả sách"), type: 'danger' });
        } finally { 
            setLoading(false); 
        }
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
                                    <div>• <strong>Số lượng trong kho:</strong> <span className="text-success fw-bold">{msg.data.stock} cuốn</span></div>
                                    
                                    {/* SỬA: Hiển thị biên lai chi tiết sau khi trả thành công */}
                                    {msg.data.totalFine > 0 && (
                                        <div className="text-danger mt-3 p-3 bg-danger-subtle border border-danger rounded">
                                            <div className="fw-bold fs-6 mb-1">⚠️ Yêu cầu thu tiền phạt: {msg.data.totalFine.toLocaleString('vi-VN')} VNĐ</div>
                                            <ul className="mb-0 text-dark">
                                                {msg.data.baseFine > 0 && <li>Phạt trễ hạn: {msg.data.baseFine.toLocaleString('vi-VN')}đ</li>}
                                                {msg.data.conditionFine > 0 && <li>Phạt tình trạng sách: {msg.data.conditionFine.toLocaleString('vi-VN')}đ</li>}
                                            </ul>
                                        </div>
                                    )}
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
                                                <option value="GOOD">Tốt (Bình thường)</option>
                                                <option value="WORN">Hơi cũ / Trầy xước (+10.000đ)</option>
                                                <option value="DAMAGED">Hư hỏng / Rách (+50.000đ)</option>
                                            </Form.Select>
                                        </Form.Group>

                                        {/* THÊM: Ô hiển thị Tổng tiền phạt (nhảy số realtime khi đổi select) */}
                                        <Form.Group className="mb-4">
                                            <Form.Label className="fw-bold text-danger small text-uppercase">Tổng tiền phạt dự kiến (VNĐ)</Form.Label>
                                            <Form.Control 
                                                type="text" 
                                                value={totalFine > 0 ? totalFine.toLocaleString('vi-VN') : '0'} 
                                                disabled 
                                                className="fw-bold text-danger bg-white fs-5"
                                            />
                                            {totalFine > 0 && (
                                                <div className="text-muted small mt-2">
                                                    <strong>Chi tiết:</strong> Trễ hạn ({calculatedFine.toLocaleString()}đ) + Hư hại ({conditionFine.toLocaleString()}đ)
                                                </div>
                                            )}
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
                                            <Image src={detail.book?.book_cover || 'https://via.placeholder.com/150x200?text=Book'}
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
                                                    <span className="text-muted small d-block text-uppercase">Hạn phải trả:</span>
                                                    <span className={`fw-bold ${detail.status === 'OVERDUE' ? 'text-danger' : 'text-dark'}`}>
                                                        {new Date(detail.due_date).toLocaleDateString('vi-VN')}
                                                    </span>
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
                                        <span className="fs-1 mb-2">📚</span>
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