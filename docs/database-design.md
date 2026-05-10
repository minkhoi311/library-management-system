# DATABASE DESIGN
## library-management-system

# 1.  Data Entities

Hệ thống quản lý thư viện bao gồm 10 thực thể dữ liệu chính phục vụ cho luồng nghiệp vụ của Độc giả, Thủ thư và Admin:

* **User**: Lưu trữ thông tin tài khoản người dùng trong hệ thống. Phân biệt các vai trò (READER, LIBRARIAN, ADMIN) thông qua phân quyền.
* **Book**: Lưu trữ thông tin chi tiết về các đầu sách hiện có trong thư viện.
* **Category**: Phân loại sách theo các danh mục khác nhau giúp việc tìm kiếm dễ dàng hơn.
* **Author**: Lưu trữ thông tin về các tác giả.
* **Publisher**: Lưu trữ thông tin về các nhà xuất bản.
* **Book_Author**: Thực thể trung gian giải quyết mối quan hệ Nhiều-Nhiều (N:M) giữa Sách và Tác giả.
* **BorrowRecord**: Ghi nhận lịch sử mượn/trả sách, lưu vết độc giả nào mượn sách và thủ thư nào phụ trách check-in/check-out.
* **Reservation**: Quản lý các yêu cầu đặt trước sách từ độc giả trong trường hợp sách đã được mượn hết.
* **FineReceipt**: Lưu trữ thông tin các khoản phí phạt phát sinh (do trả quá hạn, làm hỏng sách...) và trạng thái thanh toán.
* **BorrowRule**: Lưu trữ các quy định mượn sách của thư viện (số ngày mượn, phí phạt, số lần gia hạn). Đây là bảng cấu hình **singleton** (chỉ tồn tại một bản ghi duy nhất).

---

# 2. Entity Attributes

### 1. Bảng `USER` (Người dùng)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `user_id` | INT | PK, Auto Increment | Mã định danh người dùng |
| `username` | VARCHAR(50) | Not Null, Unique | Tên đăng nhập |
| `password` | VARCHAR(255) | Not Null | Mật khẩu (lưu dưới dạng mã hóa/hash) |
| `full_name` | VARCHAR(100) | Not Null | Họ và tên |
| `email` | VARCHAR(100) | Not Null, Unique | Địa chỉ email |
| `phone` | VARCHAR(15) | | Số điện thoại liên hệ |
| `role` | VARCHAR(20) | Not Null | Vai trò (`READER`, `LIBRARIAN`, `ADMIN`) |
| `is_active` | BOOLEAN | Default TRUE | Trạng thái tài khoản (Đang hoạt động/Khóa) |

### 2. Bảng `BOOK` (Sách)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `book_id` | INT | PK, Auto Increment | Mã sách |
| `title` | VARCHAR(255) | Not Null | Têu đề cuốn sách |
| `isbn` | VARCHAR(20) | Unique | Mã số tiêu chuẩn quốc tế ISBN |
| `published_year`| INT | | Năm xuất bản |
| `total_quantity`| INT | Not Null, Default 1 | Tổng số lượng bản sao hiện có |
| `avail_quantity`| INT | Not Null | Số lượng còn lại trên kệ để cho mượn |
| `category_id` | INT | FK | Tham chiếu đến bảng `CATEGORY` |
| `publisher_id` | INT | FK | Tham chiếu đến bảng `PUBLISHER` |

### 3. Bảng `CATEGORY` (Danh mục)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `category_id` | INT | PK, Auto Increment | Mã danh mục |
| `name` | VARCHAR(100) | Not Null, Unique | Tên danh mục (Ví dụ: CNTT, Văn học) |
| `description` | TEXT | | Mô tả chi tiết danh mục |

### 4. Bảng `AUTHOR` (Tác giả)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `author_id` | INT | PK, Auto Increment | Mã tác giả |
| `name` | VARCHAR(100) | Not Null | Tên tác giả |
| `bio` | TEXT | | Tiểu sử hoặc thông tin thêm |

### 5. Bảng `PUBLISHER` (Nhà xuất bản)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `publisher_id` | INT | PK, Auto Increment | Mã nhà xuất bản |
| `name` | VARCHAR(100) | Not Null | Tên nhà xuất bản |
| `address` | VARCHAR(255) | | Địa chỉ trụ sở |
| `phone` | VARCHAR(15) | | Số điện thoại liên hệ |

### 6. Bảng `BOOK_AUTHOR` (Sách - Tác giả)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `book_id` | INT | PK, FK | Tham chiếu đến bảng `BOOK` |
| `author_id` | INT | PK, FK | Tham chiếu đến bảng `AUTHOR` |

### 7. Bảng `BORROW_RECORD` (Phiếu mượn trả)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `record_id` | INT | PK, Auto Increment | Mã phiếu mượn/trả |
| `reader_id` | INT | FK | Tham chiếu `USER` (Độc giả thực hiện mượn) |
| `librarian_id` | INT | FK (nullable) | Tham chiếu `USER` (Thủ thư duyệt mượn/trả) |
| `book_id` | INT | FK | Tham chiếu `BOOK` (Cuốn sách được mượn) |
| `borrow_date` | DATETIME | Not Null | Ngày giờ mượn sách |
| `due_date` | DATETIME | Not Null | Ngày giờ hết hạn mượn |
| `return_date` | DATETIME | (nullable) | Ngày giờ trả sách thực tế |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`UNBORROW`, `BORROWED`, `RETURNED`, `OVERDUE`) |

### 8. Bảng `RESERVATION` (Phiếu đặt trước)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `reservation_id`| INT | PK, Auto Increment | Mã phiếu đặt trước |
| `reader_id` | INT | FK | Tham chiếu `USER` (Độc giả đặt trước) |
| `book_id` | INT | FK | Tham chiếu `BOOK` (Sách được đặt) |
| `librarian_id` | INT | FK (nullable) | Tham chiếu `USER` (Thủ thư duyệt đơn) |
| `reserve_date` | DATETIME | Default CURRENT_TIMESTAMP| Ngày giờ tạo yêu cầu đặt sách |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`PENDING`, `FULFILLED`) |

### 9. Bảng `FINE_RECEIPT` (Phiếu thu phạt)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `fine_id` | INT | PK, Auto Increment | Mã phiếu phạt |
| `record_id` | INT | FK, Unique | Tham chiếu `BORROW_RECORD` (1-1) |
| `amount` | DECIMAL(10,2)| Not Null | Số tiền phạt |
| `reason` | VARCHAR(255) | | Lý do phạt (Ví dụ: Trễ hạn 3 ngày) |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP| Ngày tạo phiếu phạt |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`UNPAID`, `PAID`) |

### 10. Bảng `BORROWRULES` (Quy định mượn) 

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `rule_id` | INT | PK, Auto Increment | Mã quy định |
| `max_borrow_days` | INT | Not Null | Số ngày tối đa được mượn sách |
| `fine_per_day` | DECIMAL(10,2) | | Tiền phạt mỗi ngày nếu trả trễ |
| `max_renew_times` | INT | Not Null | Số lần tối đa được gia hạn sách |
| `max_renew_days` | INT | Not Null | Số ngày tối đa cho mỗi lần gia hạn |