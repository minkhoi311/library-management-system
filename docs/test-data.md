# Dữ liệu kiểm thử (Test Data)

Dữ liệu được tạo bởi các fixture trong `conftest.py` và các file test.

## Người dùng (User)

| Biến fixture | username | password | role | is_active | Mục đích |
|--------------|----------|----------|------|-----------|----------|
| `reader` | reader | Pass123! | READER | True | Độc giả chính |
| `reader_b` | reader_b | Pass123! | READER | True | Độc giả thứ hai (test isolation) |
| `librarian` | librarian | Pass123! | LIBRARIAN | True | Thủ thư |
| `admin_user` | admin | Pass123! | ADMIN | True | Quản trị viên |

## Sách (Book)

| Fixture | title | avail_quantity | total_quantity | Ghi chú |
|---------|-------|---------------|----------------|---------|
| `available_book` | Sách Còn Hàng | 5 | 10 | Còn sách |
| `out_of_stock_book` | Sách Hết Kho | 0 | 10 | Đã hết hàng |

Đính kèm `category` = "Fiction", `publisher` = "NXB Trẻ".

## Quy định mượn (BorrowRule)

| Fixture | pk | max_borrow_days | fine_per_day | max_renew_times | max_renew_days |
|---------|----|-----------------|--------------|-----------------|----------------|
| `borrow_rule` | 1 | 14 | 5000 | 1 | 7 |

## Phiếu mượn (BorrowRecord)

| Fixture | reader | librarian | book | status | borrow_date | due_date |
|---------|--------|-----------|------|--------|-------------|----------|
| `active_borrow_record` | reader | librarian | available_book | BORROWED | now | now + 14 days |
| `overdue_borrow_record` | reader | librarian | available_book | OVERDUE | now - 20 days | now - 6 days |

## Đặt trước (Reservation)

| Fixture | reader | book | status |
|---------|--------|------|--------|
| `pending_reservation` | reader | out_of_stock_book | PENDING |