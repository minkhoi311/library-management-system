# API DOCUMENTATION  
## library-management-system

# Tài liệu API - Hệ Thống Quản Lý Thư Viện (Library Management)

Hệ thống bao gồm 30 API endpoints, được chia thành 6 nhóm chính phục vụ cho 3 phân hệ người dùng: Độc giả (Reader), Thủ thư (Librarian) và Quản trị viên (Admin).

## 1. Nhóm API Xác thực & Người dùng (Auth & User API)

Quản lý việc đăng nhập, đăng ký và thông tin tài khoản cho cả 3 nhóm người dùng.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Đăng nhập cấp Token (JWT) |
| `POST` | `/api/auth/register` | Public | Đăng ký tài khoản Độc giả |
| `GET` | `/api/auth/me` | All | Lấy thông tin tài khoản hiện tại |
| `PUT` | `/api/auth/password` | All | Đổi mật khẩu |
| `GET` | `/api/users` | Admin, Librarian | Thủ thư lấy danh sách độc giả, Admin lấy toàn bộ user |
| `PUT` | `/api/users/{id}/status`| Admin | Admin khóa/mở khóa tài khoản |

## 2. Nhóm API Quản lý Sách & Danh mục (Catalog API)

Phục vụ tính năng tìm kiếm cho độc giả và tính năng quản lý danh mục sách, tác giả, nhà xuất bản cho Admin.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/books` | Public | Tìm kiếm sách (lọc theo title, author, category) |
| `GET` | `/api/books/{id}` | Public | Xem chi tiết sách và tình trạng (số lượng còn lại) |
| `POST` | `/api/books` | Admin | Thêm sách mới vào thư viện |
| `PUT` | `/api/books/{id}` | Admin | Cập nhật thông tin sách |
| `DELETE`| `/api/books/{id}` | Admin | Xóa sách (chỉ xóa khi sách chưa có lịch sử mượn) |
| `GET` | `/api/categories` | Public | Lấy danh sách thể loại sách |
| `POST` | `/api/categories` | Admin | Quản lý danh mục: Thêm danh mục mới |
| `PUT` | `/api/categories/{id}` | Admin | Quản lý danh mục: Sửa tên/mô tả danh mục |
| `GET` | `/api/authors` | Public | Lấy danh sách tác giả |
| `POST` | `/api/authors` | Admin | Quản lý tác giả: Thêm thông tin tác giả |
| `GET` | `/api/publishers` | Public | Lấy danh sách Nhà xuất bản |
| `POST` | `/api/publishers` | Admin | Quản lý NXB: Thêm nhà xuất bản |

## 3. Nhóm API Mượn/Trả Sách (Circulation API)

Phục vụ nghiệp vụ check-in/check-out cốt lõi của Thủ thư.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/borrow-records` | All | Độc giả xem lịch sử mượn của mình; Thủ thư xem toàn bộ để theo dõi |
| `GET` | `/api/borrow-records/{id}`| All | Xem chi tiết 1 phiếu mượn/trả |
| `POST` | `/api/borrow-records/out`| Librarian | Thủ thư làm thủ tục Check-out (cho mượn) sách cho độc giả |
| `PUT` | `/api/borrow-records/in` | Librarian | Thủ thư làm thủ tục Check-in (nhận trả) sách |

## 4. Nhóm API Đặt trước Sách (Reservation API)

Phục vụ luồng độc giả đặt trước khi sách đã hết và thủ thư xử lý yêu cầu đặt trước.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/reservations` | Reader, Librarian| Xem danh sách đặt trước |
| `POST` | `/api/reservations` | Reader | Độc giả đặt trước sách (chỉ thực hiện được nếu sách đã hết) |
| `PUT` | `/api/reservations/{id}/cancel` | Reader | Độc giả chủ động hủy yêu cầu đặt trước |
| `PUT` | `/api/reservations/{id}/process`| Librarian | Thủ thư xử lý đặt trước (VD: xác nhận có sách và chuyển thành phiếu mượn) |

## 5. Nhóm API Phí Phạt (Fine API)

Phục vụ quy trình thu phí phạt và thanh toán online.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/fines` | Reader, Librarian| Độc giả xem các khoản phạt của mình; Thủ thư xem toàn bộ khoản phạt |
| `POST` | `/api/fines/{id}/pay` | Reader, Librarian| Độc giả thanh toán online phí phạt, hoặc Thủ thư xác nhận đã thu tiền mặt |

## 6. Nhóm API Cấu hình (System Rule API)

Dành cho Admin cấu hình các quy định hoạt động của thư viện.

| Method | Endpoint | Quyền (Role) | Mô tả & Tính năng tương ứng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/rules` | All | Xem các quy định hiện hành (số ngày mượn tối đa, mức phạt mỗi ngày...) |
| `PUT` | `/api/rules/{id}` | Admin | Cập nhật cấu hình quy định thư viện |