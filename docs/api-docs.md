# TÀI LIỆU API: HỆ THỐNG QUẢN LÝ THƯ VIỆN SỐ HÓA

**Lưu ý chung về Bảo mật & Công nghệ (Django OAuth Toolkit):**
* Hệ thống sử dụng chuẩn OAuth2. Tất cả các API (ngoại trừ Đăng ký, Lấy Token và Tìm kiếm sách) đều yêu cầu Header xác thực: `Authorization: Bearer <access_token>`.
* **Quy tắc định danh:** * Thông tin định danh của Độc giả (Reader) được trích xuất trực tiếp từ Token (`request.user`).
  * Sử dụng `uuid` (VD: `123e4567-e89b...`) cho các thao tác liên quan đến **Người dùng (User)** để bảo mật.
  * Sử dụng `id` số đếm (1, 2, 3...) cho các tài nguyên chung như **Sách, Danh mục, Phiếu mượn, Phí phạt** để tối ưu hiệu suất.
* **Mã lỗi chuẩn:** `401 Unauthorized` (Chưa đăng nhập/Token hết hạn), `403 Forbidden` (Không có quyền truy cập - sai Role), `404 Not Found` (Không tìm thấy tài nguyên), `415 Unsupported Media Type` (Sai định dạng file/header).

---

### 1. Module Authentication & User Profile (Tối mật)
* **POST** `/auth/register/`
  * **Mục đích:** Đăng ký tài khoản Độc giả mới (role mặc định là READER).
  * **Payload (JSON):** `email`, `username`, `password`.
  * **Quyền:** Public.

* **POST** `/users/`   **← (đăng nhập và lấy token)**
  * **Mục đích:** Đăng nhập và nhận **auth token** (cùng cơ chế token của DRF).
  * **Payload (JSON):** `username`, `password`.
  * **Response mẫu (200 OK):**
    ```json
    {
      "token": "9944b09199c62bcf9418ad8e0dde4e6c3f1e4ecf",
      "user": {
        "user_id": 1,
        "username": "nguyenvana",
        "email": "vana@example.com",
        "full_name": "Nguyễn Văn A",
        "role": "READER",
        "avatar": null
      }
    }
    ```

* **PATCH** `/users/current-user/`
  * **Mục đích:** Cập nhật thông tin cá nhân.
  * **Payload:** `full_name`, `phone`, `avatar_url` (Không gửi password ở đây).
  * **Quyền:** Đã đăng nhập.

* **PATCH** `/users/current-user/change-password/`
  * **Mục đích:** Thay đổi mật khẩu người dùng.
  * **Payload:** `old_password`, `new_password`.
  * **Quyền:** Đã đăng nhập.

---

### 2. Module Catalog (Quản lý Sách & Danh mục)

* **GET** `/books/`
  * **Mục đích:** Tìm kiếm và lấy danh sách sách (Có phân trang mặc định 8 items/page).
  * **Query Params:** `?title={text}&category={id}`
  * **Quyền:** Public.
  * **Response Mẫu (200 OK):**
    ```json
    {
      "count": 120,
      "next": "http://api.../books/?page=2",
      "previous": null,
      "results": [
        {
          "book_id": 15,
          "title": "Clean Code",
          "category_name": "Lập trình",
          "authors": ["Robert C. Martin"],
          "book_cover": "https://..."
        }
      ]
    }
    ```

* **GET** `/books/<book_id>/`
  * **Mục đích:** Xem chi tiết sách và số lượng tồn kho.
  * **Quyền:** Public.

* **POST** `/books/`
  * **Mục đích:** Thêm sách mới.
  * **Quyền:** Chỉ ADMIN.

* **PUT/PATCH** `/books/<book_id>/`
  * **Mục đích:** Cập nhật thông tin sách.
  * **Quyền:** Chỉ ADMIN.

* **DELETE** `/books/<book_id>/`
  * **Mục đích:** Xóa sách (Áp dụng Soft-delete: chuyển `is_active = False` nếu sách đã từng được mượn).
  * **Quyền:** Chỉ ADMIN.

* **GET** `/categories/`, `/authors/`, `/publishers/`
  * **Mục đích:** Lấy danh sách phân loại.
  * **Quyền:** Public.

* **POST / PUT / DELETE** `/categories/<category_id>/`
  * **Mục đích:** Thêm / Sửa / Xóa danh mục.
  * **Quyền:** Chỉ ADMIN.

---

### 3. Module Circulation (Mượn & Trả Sách)

* **GET** `/borrow-records/`
  * **Mục đích:** Xem danh sách phiếu mượn/trả. (Reader tự động thấy phiếu của mình, Librarian thấy tất cả).
  * **Query Params:** `?status=BORROWED|RETURNED|OVERDUE`
  * **Quyền:** Đã đăng nhập.

* **POST** `/borrow-records/out/`
  * **Mục đích:** Thủ thư làm thủ tục cho mượn sách (Check-out).
  * **Payload (JSON):** `book_id`, `reader_id` (Thủ thư quét thẻ để lấy ID của Độc giả).
  * **Quyền:** Chỉ LIBRARIAN.

* **POST** `/borrow-records/request-borrow/`
  * **Mục đích:** Reader làm thủ tục mượn sách.
  * **Payload (JSON):** `book_id`, `reader_id`
  * **Quyền:** Chỉ Reader.

* **GET** `/borrow-records/<record_id>/in/`
  * **Mục đích:** Thủ thư lấy các các borrow-records của reader
  * **Payload (JSON):** `book_id`, `reader_id`, `librarian_id`
  * **Quyền:** Chỉ LIBRARIAN.

* **PUT** `/borrow-records/<record_id>/in/`
  * **Mục đích:** Thủ thư làm thủ tục nhận trả sách (Check-in). Tự động sinh khoản phạt nếu trễ hạn.
  * **Payload (JSON):** `condition`
  * **Quyền:** Chỉ LIBRARIAN.

---

### 4. Module Reservation (Đặt trước Sách)

* **POST** `/reservations/
  * **Mục đích:** Độc giả đặt trước sách (chỉ được phép khi sách hết tồn kho).
  * **Payload (JSON):** `book_id`.
  * **Quyền:** Chỉ READER.

* **GET** `/reservations/`
  * **Mục đích:** Lấy danh sách yêu cầu đặt trước.
  * **Quyền:** READER / LIBRARIAN.

* **PATCH** `/reservations/<reservation_id>`
  * **Mục đích:** Thủ thư xác nhận đã có sách cho người đặt (Trạng thái -> `FULFILLED`).
  * **Quyền:** Chỉ LIBRARIAN.

* * **DELETE** `/reservations/<reservation_id>`
  * **Mục đích:** Hủy một yêu cầu đặt trước.
  * **Quyền:** Chỉ LIBRARIAN.

---


### 5. Module System Rules & Statistics (Cấu hình & Báo cáo)

* **GET** `/rules/`
  * **Mục đích:** Xem cấu hình quy định (số ngày mượn, phí phạt).
  * **Quyền:** Public.

* **PATCH** `/rules/`
  * **Mục đích:** Cập nhật quy định hệ thống (Chỉ có 1 bản ghi duy nhất, không cần truyền ID).
  * **Payload (JSON):** `max_borrow_days`, `fine_per_day`, v.v.
  * **Quyền:** Chỉ ADMIN.

* **GET** `/stats/reports/ / /stats/most-borrowed/ /stats/overdue-books/ |`
  * **Mục đích:** Xem báo cáo thống kê.
  * **Query Params:** `?type=hot_books|overdue_readers`
  * **Quyền:** ADMIN 