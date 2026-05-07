import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Image, Spinner, Badge, ListGroup } from 'react-bootstrap';
import API from '../../api/axios';

const CheckOut = () => {
    const [username, setUsername]   = useState('');
    const [bookTitle, setBookTitle] = useState('');

    const [userInfo, setUserInfo]   = useState(null);
    const [bookList, setBookList]   = useState([]);   // kết quả tìm sách
    const [selectedBook, setSelectedBook] = useState(null);

    const [errors, setErrors] = useState({ user: '', book: '' });
    const [msg, setMsg]       = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);

    // ── Tìm độc giả theo username ──────────────────────────────────
const handleUserLookup = async () => {
    if (!username.trim()) return;
    setUserInfo(null);
    setErrors(p => ({ ...p, user: '' }));
    try {
        const res = await API.get(`/users/?username=${username.trim()}`);
        const results = res.data.results || res.data;
        if (results.length > 0) {
            setUserInfo(results[0]);
        } else {
            setErrors(p => ({ ...p, user: 'Không tìm thấy độc giả này!' }));
        }
    } catch {
        setErrors(p => ({ ...p, user: 'Không tìm thấy độc giả này!' }));
    }
};

    // ── Tìm sách theo tên ─────────────────────────────────────────
    const handleBookSearch = async () => {
        if (!bookTitle.trim()) return;
        setBookList([]);
        setSelectedBook(null);
        setErrors(p => ({ ...p, book: '' }));
        try {
            const res = await API.get(`/books/?title=${encodeURIComponent(bookTitle.trim())}`);
            const results = res.data.results;
            if (results.length > 0) {
                setBookList(results);
            } else {
                setErrors(p => ({ ...p, book: 'Không tìm thấy sách nào phù hợp!' }));
            }
        } catch {
            setErrors(p => ({ ...p, book: 'Lỗi tìm kiếm sách!' }));
        }
    };

    // ── Xác nhận cho mượn ─────────────────────────────────────────
const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo || !selectedBook) return;
    setLoading(true);
    setMsg({ text: '', type: '' });
    try {
        const payload = {
                reader_id: userInfo.user_id, 
                book_id: selectedBook.book_id
            };
            
            console.log("Dữ liệu gửi lên Backend:", payload); 

            await API.post('borrow-records/out/', payload);
        setMsg({ text: `Cho mượn thành công! Sách "${selectedBook.title}"`, type: 'success' });
        setUsername(''); setBookTitle('');
        setUserInfo(null); setBookList([]); setSelectedBook(null);
    } catch (err) {
        const errData = err.response?.data;
        const detail  = errData?.detail
            || errData?.book_id?.[0]
            || errData?.reader_id?.[0]
            || 'Lỗi khi tạo lệnh mượn.';
        setMsg({ text: detail, type: 'danger' });
    } finally {
        setLoading(false);
    }
};

    const canBorrow = userInfo && selectedBook && selectedBook.avail_quantity > 0;

    return (
        <Container className="mt-4">
            <h2 className="bg-success text-white text-center fw-bold p-3 rounded mb-4 text-uppercase">
                Trang Mượn Sách
            </h2>

            <Row className="justify-content-center mb-2">
                <Col lg={10}>
                    {msg.text && (
                        <Alert variant={msg.type} dismissible onClose={() => setMsg({ text: '', type: '' })} className="shadow-sm">
                            {msg.text}
                        </Alert>
                    )}
                </Col>
            </Row>

            <Row className="g-4 justify-content-center">

                {/* ── CỘT TRÁI: FORM NHẬP ─────────────────────────── */}
                <Col lg={5}>
                    <Card className="border-0 shadow-sm p-4 h-100">
                        <Form onSubmit={handleSubmit}>

                            {/* TÌM ĐỘC GIẢ */}
                            <Form.Group className="mb-4">
                                <Form.Label className="fw-bold small text-uppercase">Username độc giả</Form.Label>
                                <div className="d-flex gap-2">
                                    <Form.Control
                                        size="lg"
                                        type="text"
                                        placeholder="Nhập username..."
                                        value={username}
                                        isInvalid={!!errors.user}
                                        onChange={e => { setUsername(e.target.value); setUserInfo(null); }}
                                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleUserLookup())}
                                    />
                                    <Button variant="outline-primary" onClick={handleUserLookup}>Tìm</Button>
                                </div>
                                {errors.user && <div className="text-danger small mt-1">{errors.user}</div>}
                            </Form.Group>

                            {/* TÌM SÁCH */}
                            <Form.Group className="mb-2">
                                <Form.Label className="fw-bold small text-uppercase">Tên sách</Form.Label>
                                <div className="d-flex gap-2">
                                    <Form.Control
                                        size="lg"
                                        type="text"
                                        placeholder="Nhập tên sách..."
                                        value={bookTitle}
                                        isInvalid={!!errors.book}
                                        onChange={e => { setBookTitle(e.target.value); setBookList([]); setSelectedBook(null); }}
                                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleBookSearch())}
                                    />
                                    <Button variant="outline-primary" onClick={handleBookSearch}>Tìm</Button>
                                </div>
                                {errors.book && <div className="text-danger small mt-1">{errors.book}</div>}
                            </Form.Group>

                            {/* DANH SÁCH SÁCH TÌM ĐƯỢC → CHỌN 1 */}
                            {bookList.length > 0 && !selectedBook && (
                                <ListGroup className="mb-3 shadow-sm" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                    {bookList.map(book => (
                                        <ListGroup.Item
                                            key={book.book_id}
                                            action
                                            onClick={() => { setSelectedBook(book); setBookList([]); }}
                                            className="d-flex align-items-center gap-2"
                                        >
                                            <Image
                                                src={book.book_cover || 'https://via.placeholder.com/30x45'}
                                                width="30" height="45"
                                                className="rounded shadow-sm"
                                            />
                                            <div>
                                                <div className="fw-bold small">{book.title}</div>
                                                <Badge bg={book.avail_quantity > 0 ? 'success' : 'danger'}>
                                                    Kho: {book.avail_quantity}
                                                </Badge>
                                            </div>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}

                            <Button
                                variant={canBorrow ? 'primary' : 'secondary'}
                                size="lg" type="submit"
                                className="w-100 fw-bold mt-3"
                                disabled={loading || !canBorrow}
                            >
                                {loading
                                    ? <Spinner size="sm" animation="border" />
                                    : 'XÁC NHẬN CHO MƯỢN'}
                            </Button>

                            {selectedBook && selectedBook.avail_quantity <= 0 && (
                                <div className="text-danger text-center small mt-2">
                                    ⚠️ Sách này đã hết trong kho!
                                </div>
                            )}
                        </Form>
                    </Card>
                </Col>

                {/* ── CỘT PHẢI: THÔNG TIN ĐỐI CHIẾU ─────────────── */}
                <Col lg={5}>
                    <Card className="border-0 shadow-sm h-100 p-4">
                        <h6 className="text-uppercase text-secondary small fw-bold mb-4 border-bottom pb-2">
                            Đối chiếu thông tin
                        </h6>

                        {/* ĐỘC GIẢ */}
                        <div className="mb-3 p-3 border rounded">
                            <small className="text-muted d-block mb-2 fw-bold">ĐỘC GIẢ:</small>
                            {userInfo ? (
                                <div className="d-flex align-items-center">
                                    <Image
                                        src={userInfo.avatar || `https://ui-avatars.com/api/?name=${userInfo.username}&background=0D8ABC&color=fff&size=50`}
                                        roundedCircle width="50" height="50"
                                        className="me-3 border"
                                    />
                                    <div>
                                        <div className="fw-bold">{userInfo.full_name || userInfo.username}</div>
                                        <div className="small text-muted">{userInfo.email}</div>
                                        <Badge bg="primary" className="mt-1">{userInfo.role}</Badge>
                                    </div>
                                </div>
                            ) : (
                                <span className="text-muted fst-italic small">Nhập username và bấm Tìm...</span>
                            )}
                        </div>

                        {/* SÁCH */}
                        <div className="p-3 border rounded">
                            <small className="text-muted d-block mb-2 fw-bold">SÁCH ĐÃ CHỌN:</small>
                            {selectedBook ? (
                                <div className="d-flex align-items-center">
                                    <Image
                                        src={selectedBook.book_cover || 'https://via.placeholder.com/45x65'}
                                        width="45" height="65"
                                        className="me-3 rounded shadow-sm"
                                    />
                                    <div>
                                        <div className="fw-bold text-primary">{selectedBook.title}</div>
                                        <div className="small text-muted mb-1">{selectedBook.authors}</div>
                                        <Badge bg={selectedBook.avail_quantity > 0 ? 'success' : 'danger'}>
                                            Còn: {selectedBook.avail_quantity} cuốn
                                        </Badge>
                                        {/* Nút đổi sách */}
                                        <Button
                                            variant="link"
                                            size="sm"
                                            className="ms-2 p-0 text-secondary"
                                            onClick={() => setSelectedBook(null)}
                                        >
                                            Đổi sách
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <span className="text-muted fst-italic small">Nhập tên sách và bấm Tìm...</span>
                            )}
                        </div>
                    </Card>
                </Col>

            </Row>
        </Container>
    );
};

export default CheckOut;