# SOFTWARE REQUIREMENTS SPECIFICATION
## library-management-system

##  Data Entities

Hệ thống quản lý thư viện bao gồm 10 thực thể dữ liệu chính phục vụ cho luồng nghiệp vụ của Độc giả, Thủ thư và Admin:

* **User**: Lưu trữ thông tin tài khoản người dùng trong hệ thống. Phân biệt các vai trò (Độc giả, Thủ thư, Admin) thông qua phân quyền.
* **Book**: Lưu trữ thông tin chi tiết về các đầu sách hiện có trong thư viện.
* **Category**: Phân loại sách theo các danh mục khác nhau giúp việc tìm kiếm dễ dàng hơn.
* **Author**: Lưu trữ thông tin về các tác giả.
* **Publisher**: Lưu trữ thông tin về các nhà xuất bản.
* **Book_Author**: Thực thể trung gian giải quyết mối quan hệ Nhiều-Nhiều (N:M) giữa Sách và Tác giả.
* **BorrowRecord**: Ghi nhận lịch sử mượn/trả sách, lưu vết độc giả nào mượn sách và thủ thư nào phụ trách check-in/check-out.
* **Reservation**: Quản lý các yêu cầu đặt trước sách từ độc giả trong trường hợp sách đã được mượn hết.
* **FineReceipt**: Lưu trữ thông tin các khoản phí phạt phát sinh (do trả quá hạn, làm hỏng sách...) và trạng thái thanh toán.
---

## Entity Attributes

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
| `librarian_id` | INT | FK | Tham chiếu `USER` (Thủ thư duyệt mượn) |
| `book_id` | INT | FK | Tham chiếu `BOOK` (Cuốn sách được mượn) |
| `borrow_date` | DATETIME | Not Null | Ngày giờ mượn sách |
| `due_date` | DATETIME | Not Null | Ngày giờ hết hạn mượn |
| `return_date` | DATETIME | | Ngày giờ trả sách thực tế (Bỏ trống nếu chưa trả) |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`BORROWED`, `RETURNED`, `OVERDUE`) |

### 8. Bảng `RESERVATION` (Phiếu đặt trước)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `reservation_id`| INT | PK, Auto Increment | Mã phiếu đặt trước |
| `reader_id` | INT | FK | Tham chiếu `USER` (Độc giả đặt trước) |
| `book_id` | INT | FK | Tham chiếu `BOOK` (Sách được đặt) |
| `reserve_date` | DATETIME | Default CURRENT_TIMESTAMP| Ngày giờ tạo yêu cầu đặt sách |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`PENDING`, `FULFILLED`, `CANCELED`) |

### 9. Bảng `FINE_RECEIPT` (Phiếu thu phạt)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `fine_id` | INT | PK, Auto Increment | Mã phiếu phạt |
| `record_id` | INT | FK, Unique | Tham chiếu `BORROW_RECORD` (Mối quan hệ 1-1) |
| `amount` | DECIMAL(10,2)| Not Null | Số tiền phạt |
| `reason` | VARCHAR(255) | | Lý do phạt (Ví dụ: Trễ hạn 3 ngày) |
| `created_at` | DATETIME | Default CURRENT_TIMESTAMP| Ngày tạo phiếu phạt |
| `status` | VARCHAR(20) | Not Null | Trạng thái (`UNPAID`, `PAID`) |

### 10. Bảng `BorrowRules` (Quy định mượn)

| Tên thuộc tính | Kiểu dữ liệu | Ràng buộc (Constraints) | Mô tả |
| :--- | :--- | :--- | :--- |
| `rule_id` | INT | PK, Auto Increment | Mã quy định |
| `admin_id` | INT | FK, Unique | Tham chiếu `Admin` (Mối quan hệ 1-1) |
| `max_borrow_days` | INT| Not Null | Số ngày tối đa được mượn sách |
| `fine_per_day` | DECIMAL(10,2) | | Tiền phạt mỗi ngày nếu trả trễ |
| `max_renew_times` | INT | Not Null | Số lần tối đa được gia hạn sách |
| `max_renew_days` | INT | Not Null | Số ngày tối đa được gia hạn sách |


# 4. Functional Requirements

## Độc Giả (End User)

**FR01: Tìm kiếm sách (Search Book)**  
  Hệ thống cho phép độc giả tìm kiếm sách theo tên sách, tác giả hoặc danh mục.

**FR02: Xem chi tiết sách (View Book Details)**  
  Hệ thống hiển thị thông tin chi tiết của sách bao gồm:  
  - Tiêu đề  
  - Tác giả  
  - Danh mục  
  - Tình trạng sách (available/borrowed)

**FR03: Đặt trước sách (Reserve Book)**  
  Hệ thống cho phép độc giả đặt trước sách nếu sách đang được mượn.

**FR04: Gia hạn sách (Renew Borrowed Book)**  
  Hệ thống cho phép độc giả gia hạn thời gian mượn sách.

**FR05: Xem lịch sử mượn (View Borrow History)**  
  Hệ thống cho phép độc giả xem lịch sử mượn sách.

---

## Thủ Thư (Business User)

**FR06: Check-out Book**  
  Thủ thư có thể cho độc giả mượn sách bằng nhập liệu (Ví dụ: nhập mã độc giả và mã sách).

**FR07: Check-in Book**  
  Thủ thư có thể cập nhật trạng thái sách khi độc giả trả sách.

**FR08: Xử lý đặt trước (Process Reservations)**  
  Thủ thư có thể xử lý các yêu cầu đặt trước sách.

**FR09: Tính phí phạt (Calculate Fine)**  
  Thủ thư được tính phí phạt online nếu độc giả trả sách trễ hạn.

---

## Admin

**FR10: Quản lý danh mục (Manage Categories)**  
  Admin có thể quản lý danh mục sách (thêm, sửa, xóa).

**FR11: Cấu hình quy định (Configure Library Rules)**  
  Admin có thể thiết lập quy định thư viện (thời gian mượn, phí phạt).

**FR12: View Reports**  
  Admin có thể xem báo cáo thống kê, ví dụ:  
  - Sách được mượn nhiều nhất  
  - Sách quá hạn thời gian mượn  
  - Số lượng sách đang mượn  

---

# 5. Main Workflow

## WF01: Tìm kiếm và Mượn sách
1. Độc giả truy cập hệ thống và tìm kiếm sách.  
2. Hệ thống hiển thị danh sách sách phù hợp.  
3. Nếu sách có sẵn, độc giả có thể yêu cầu mượn sách.  
4. Thủ thư check-out sách trong hệ thống.  
5. Hệ thống lưu giao dịch mượn sách và cập nhật trạng thái sách.  

## WF02: Đặt trước sách
1. Độc giả truy cập hệ thống và tìm kiếm sách.  
2. Hệ thống hiển thị sách đang được mượn.  
3. Độc giả chọn đặt trước sách.  
4. Hệ thống lưu yêu cầu đặt trước.  
5. Khi sách được trả, thủ thư sẽ thông báo cho độc giả.  

## WF03: Return Book
1. Độc giả trả sách.  
2. Thủ thư check-in sách trong hệ thống.  
3. Hệ thống cập nhật trạng thái sách.  
4. Nếu sách trả trễ, hệ thống tính phí phạt.  
5. Độc giả thanh toán phí phạt (nếu có).  

## WF04: Admin Management
1. Admin đăng nhập vào hệ thống.  
2. Admin quản lý danh mục sách và quy định.  
3. Hệ thống lưu thay đổi và cập nhật cơ sở dữ liệu.  

## WF05: View Reports
1. Admin đăng nhập vào hệ thống.  
2. Admin truy cập Report Dashboard.  
3. Hệ thống hiển thị các báo cáo thống kê.  
---
## 1.1 Purpose

Hệ thống được xây dựng giúp lưu trữ và quản lý dữ liệu trong thời gian dài một cách an toàn và có tổ chức. Nhờ đó, thông tin có thể được tra cứu, cập nhật và sử dụng thuận tiện, đồng thời hạn chế nguy cơ mất mát dữ liệu so với phương pháp quản lý thủ công.

Đối với nhóm người dùng là thủ thư, hệ thống hỗ trợ quản lý quá trình mượn và trả sách của độc giả, quản lý và lưu trữ thông tin của người đọc, thực hiện thu các khoản phí như phí trễ hạn hoặc các khoản phí khác theo quy định của thư viện. Đối với độc giả, hệ thống tạo điều kiện thuận lợi trong việc tra cứu sách, đăng ký đặt trước tài liệu, gia hạn thời gian mượn sách và thực hiện thanh toán phí theo quy định của thư viện. Bên cạnh đó, hệ thống còn hỗ trợ Admin trong việc quản lý các danh mục thông tin, thiết lập các quy định vận hành của thư viện và cung cấp các báo cáo nhằm hỗ trợ tăng cường hiệu quả vận hành và nâng cao chất lượng quản lý của thư viện.

## 1.2 Scope


Hệ thống bao gồm các chức năng phục vụ cho ba nhóm người dùng chính: thủ thư, độc giả và Admin. Hệ thống cho phép thủ thư thực hiện các thao tác liên quan đến sách như xem thông tin quá trình mượn và trả sách, đặt trước sách cho độc giả. Độc giả có thể tìm kiếm sách, xem thông tin của sách, tình trạng tồn kho của sách và có thể đặt trước sách nếu không có sẵn tại thư viện. Admin quản lý danh mục sách, tác giả và nhà xuất bản, đưa ra quy định về số ngày mượn và phí phạt cho độc giả, thực hiện lập các báo cáo thống kê.

## 1.3 Definitions, Acronyms, Abbreviations

|   Term   |          Meaning           |
|----------|----------------------------|
|   Admin  |  Quản trị viên             |
| Username |  Tên người dùng hệ thống   |
| Fullname |  Tên đầy đủ của người dùng |

---
# 2. Overall Description

## 2.1 Product Perspective

Hệ thống quản lý thư viện sách là một ứng dụng phần mềm quản lý (Library Management System) được xây dựng trên nền tảng web-based application, sử dụng cơ sở dữ liệu (database) để lưu trữ và quản lý thông tin sách, độc giả và lịch sử mượn – trả. Hệ thống cung cấp các chức năng như CRUD dữ liệu sách, quản lý người dùng với cơ chế authentication và role-based access control, tìm kiếm sách, theo dõi giao dịch mượn trả và tạo báo cáo. Ngoài ra, hệ thống có thể tích hợp barcode/QR code scanning, API kết nối hệ thống khác, và email notification service để nhắc hạn trả sách, giúp nâng cao hiệu quả quản lý và trải nghiệm người dùng.

## 2.2 System Overview

Hệ thống quản lý thư viện sách là một hệ thống phần mềm được phát triển nhằm hỗ trợ quản lý và tổ chức các hoạt động trong thư viện một cách hiệu quả. Hệ thống cho phép quản lý thông tin sách, độc giả và các giao dịch mượn – trả thông qua một giao diện web thân thiện với người dùng.

Các chức năng chính của hệ thống bao gồm:

* Thủ thư: có thể tìm kiếm sách, đăng ký đặt trước sách, kiểm tra thời hạn mượn sách và tiến hành thanh toán phí phạt.

* Độc giả": có thể tìm kiếm sách, đặt trước sách và thanh toán phí theo yêu cầu của thư viện

* Admin: có thể quản lý sách, quản lý tác giả, xem báo cáo thống kê. Có quyền truy cập cao nhất trong hệ thống.

Tất cả dữ liệu được lưu trữ và xử lý trong cơ sở dữ liệu, giúp đảm bảo tính nhất quán và dễ dàng quản lý. Hệ thống góp phần nâng cao hiệu quả vận hành thư viện và cải thiện trải nghiệm của người sử dụng.

## 2.3 User Roles

| Role | Description |
|------|------------|
| Admin | Quản lý toàn bộ hoạt động của hệ thống bao gồm quản lý sách, tác giả, nhà xuất bản, các quy định mượn/trả sách của độc giả. Xem báo cáo thống kê. Có quyền truy cập cao nhất trong hệ thống. |
| Thủ thư | Quản lý quá trình mượn/trả sách, thực hiện đặt trước sách cho độc giả. |
| Độc giả | Đăng ký mượn/trả sách, tra cứu sách cần tìm, đặt trước sách khi sách không có sẵn tại thư viện, thanh toán phí cho thư viện. |

## 2.4 Assumptions & Constraints

- Hệ thống quản lý thư viện sách được xây dựng với giả định rằng thư viện có sẵn hạ tầng công nghệ thông tin như máy tính và kết nối Internet để vận hành web-based application. 
- Người dùng (thủ thư và độc giả) có tài khoản đăng nhập và kiến thức cơ bản về sử dụng máy tính. 
- Tất cả dữ liệu về sách, độc giả và giao dịch mượn/trả được lưu trữ trong cơ sở dữ liệu (database) của hệ thống, và có thể sử dụng barcode hoặc QR code để hỗ trợ quản lý sách nhanh chóng và chính xác.

### Constraints
- Hệ thống phải chạy trên nền tảng web (web-based system).
- Dữ liệu phải được lưu trữ trong cơ sở dữ liệu (database).
- Hệ thống phải đảm bảo bảo mật dữ liệu (data security) và phân quyền truy cập (access control).
- Phần mềm phải tương thích với máy tính và trình duyệt web hiện có của thư viện.


---

# 3. System Features (Functional Requirements)

Bao gồm: 
+ Quản lý sách: thêm, sửa, xóa và cập nhật thông tin sách (CRUD operations).
+ Quản lý độc giả: lưu trữ và cập nhật thông tin người dùng. 
+ Mượn – trả sách: ghi nhận và theo dõi các giao dịch mượn sách.
+  Tìm kiếm sách: cho phép người dùng tìm kiếm theo tên sách, tác giả hoặc thể loại. 
+ Quản lý tài khoản và phân quyền: đăng nhập hệ thống và phân quyền cho thủ thư hoặc quản trị viên.
+ Thống kê và báo cáo: tạo báo cáo về số lượng sách, tình trạng mượn trả



