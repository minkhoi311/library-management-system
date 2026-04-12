import React, { useEffect, useState } from "react";
import api from "../../api/axios";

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
        api.get("/api/reports/most-borrowed/"),
        api.get("/api/reports/overdue/"),
        api.get("/api/reports/current-borrowed/")
      ]);

      setMostBorrowed(res1.data);
      setOverdue(res2.data);
      setCurrentBorrowed(res3.data);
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
        <>
          {/* 🔥 MOST BORROWED */}
          <h4 className="mt-4">📚 Top 5 sách được mượn nhiều nhất</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th></th>
                <th>Tên sách</th>
                <th>Số lượt mượn</th>
              </tr>
            </thead>
            <tbody>
              {mostBorrowed.length > 0 ? (
                mostBorrowed.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.book_title}</td>
                    <td>{item.borrow_count}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* 🔥 OVERDUE */}
          <h4 className="mt-4 text-danger">⚠️ Top 5 sách quá hạn</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th></th>
                <th>Tên sách</th>
                <th>Độc giả</th>
                <th>Hạn trả</th>
              </tr>
            </thead>
            <tbody>
              {overdue.length > 0 ? (
                overdue.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.book_title}</td>
                    <td>{item.reader_name}</td>
                    <td>{new Date(item.due_date).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* 🔥 CURRENT BORROWED */}
          <h4 className="mt-4 text-success">📖 Sách đang được mượn</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th></th>
                <th>Tên sách</th>
                <th>Độc giả</th>
                <th>Ngày mượn</th>
              </tr>
            </thead>
            <tbody>
              {currentBorrowed.length > 0 ? (
                currentBorrowed.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.book_title}</td>
                    <td>{item.reader_name}</td>
                    <td>{new Date(item.borrow_date).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">Không có dữ liệu</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}