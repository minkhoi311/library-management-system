import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { Card, Row, Col } from "react-bootstrap";

export default function ReportPage() {
  const [mostBorrowed, setMostBorrowed] = useState([]);
  const [overdue, setOverdue] = useState([]);
  const [currentBorrowed, setCurrentBorrowed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [res1, res2, res3] = await Promise.all([
        api.get("/stats/most-borrowed/"),
        api.get("/stats/overdue-books/"),
        api.get("/stats/current-borrowed/") //
      ]);

      setMostBorrowed(res1.data);
      setOverdue(res2.data.results);
      setCurrentBorrowed(res3.data.results);
    } catch (error) {
      console.error("Lỗi load report:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="bg-primary text-white fw-bold text-center p-3 rounded">
        📊 BÁO CÁO THỐNG KÊ
      </h2>

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <Row className="mt-4 g-4">
          {/* 📚 MOST BORROWED */}
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Header className="fw-bold">📚 Top 5 sách mượn nhiều</Card.Header>
              <Card.Body>
                {mostBorrowed.length > 0 ? (
                  mostBorrowed.map((item, index) => (
                    <p key={index} className="mb-2">
                      {index + 1}. <strong>{item.book_title}</strong> ({item.borrow_count} lượt)
                    </p>
                  ))
                ) : (
                  <p className="text-muted">Không có dữ liệu</p>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* ⚠️ OVERDUE */}
          <Col md={4}>
            <Card className="shadow-sm h-100 border-danger">
              <Card.Header className="fw-bold text-danger">⚠️ Sách quá hạn</Card.Header>
              <Card.Body>
                {overdue.length > 0 ? (
                  overdue.map((item, index) => (
                    <div key={index} className="mb-2">
                      {index + 1}. <strong>{item.book_title}</strong> - {item.reader_name}
                      <br />
                      Hạn: {new Date(item.due_date).toLocaleDateString()}
                    </div>
                  ))
                ) : (
                  <p className="text-muted">Không có dữ liệu</p>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* 📖 CURRENT BORROWED */}
          <Col md={4}>
            <Card className="shadow-sm h-100 border-success">
              <Card.Header className="fw-bold text-success">📖 Đang được mượn</Card.Header>
              <Card.Body>
                {currentBorrowed.length > 0 ? (
                  currentBorrowed.map((item, index) => (
                    <div key={index} className="mb-2">
                      {index + 1}. <strong>{item.book_title}</strong> - {item.reader_name}
                      <br />
                      Ngày mượn: {new Date(item.borrow_date).toLocaleDateString()}
                    </div>
                  ))
                ) : (
                  <p className="text-muted">Không có dữ liệu</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
}
