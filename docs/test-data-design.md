# Thiết kế dữ liệu kiểm thử (Test Data Design)

Mục tiêu: Mỗi fixture trong `conftest.py` đại diện cho một trạng thái điển hình của hệ thống.

| Fixture | Loại dữ liệu | Kỹ thuật thiết kế | Lý do |
|---------|-------------|------------------|-------|
| `reader`, `reader_b` | Người dùng hợp lệ | Equivalence Partitioning | Hai reader độc lập để kiểm tra isolation (Reader chỉ thấy phiếu của mình) |
| `librarian`, `admin_user` | Người dùng có quyền cao | Role-based | Xác thực phân quyền |
| `available_book` | Sách còn hàng | Boundary (avail=5) | Kiểm tra luồng mượn bình thường |
| `out_of_stock_book` | Sách hết hàng | Boundary (avail=0) | Kiểm tra từ chối mượn, kích hoạt đặt trước |
| `borrow_rule` | Quy định mượn | Singleton, default values | Áp dụng cho mọi phiếu mượn, test overwrite bởi Admin |
| `active_borrow_record` | Đang mượn, chưa trễ | Happy path | Test check-in đúng hạn |
| `overdue_borrow_record` | Quá hạn 6 ngày | Negative, giá trị quá khứ | Test tính phạt trễ hạn |
| `pending_reservation` | Đặt trước chờ duyệt | Happy path | Test duyệt đặt trước (Librarian) |

Dữ liệu được thiết kế để tái sử dụng tối đa, mỗi test nhận fixture độc lập nhờ cơ chế `db` của pytest-django.