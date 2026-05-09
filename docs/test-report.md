# TEST REPORT
# library-management-system
---
## 1. Giới thiệu
Tài liệu này tổng hợp kết quả kiểm thử của hệ thống eLibrary bao gồm:

- Unit Test
- Manual Test
- Automation Test

Mục tiêu nhằm đảm bảo các chức năng của hệ thống hoạt động đúng, ổn định và đáp ứng yêu cầu.

---

# 2. Unit Test

## Mục tiêu

Kiểm tra các hàm và logic xử lý ở mức nhỏ nhất của hệ thống.

## Công cụ sử dụng

- Pytest

## Nội dung kiểm thử

- Authentication
- CRUD dữ liệu
- Validation dữ liệu
- Borrow flow
- Borrow rules
- Catalog management
- Circulation processing
- Reservation management

## Các file unit test

| File | Chức năng kiểm thử |
|---|---|
| test_authentication.py | Đăng nhập, xác thực người dùng |
| test_book.py | Quản lý sách |
| test_borrow_book.py | Mượn sách |
| test_borrow_records.py | Lịch sử mượn trả |
| test_borrow_rules.py | Quy định mượn sách |
| test_catalog.py | Danh mục sách |
| test_circulation.py | Xử lý lưu thông sách |
| test_reservation.py | Xử lý đặt trước sách |

## Kết quả

- Các test chạy thành công. Có lỗi liên quan đến backend trong một vài module và đã được fix sau đó.
- Logic xử lý đúng như mong đợi
- Cover được 90%
---

# 3. Manual Test

## Mục tiêu

Kiểm tra giao diện và trải nghiệm thực tế của người dùng.

## Nội dung kiểm thử

- Đăng nhập / đăng xuất
- Phân quyền Admin / Reader
- Quản lý danh mục
- Cập nhật quy định mượn sách
- Xem báo cáo
- Responsive UI

## Kết quả

- Các chức năng hoạt động ổn định
- Giao diện hiển thị đúng
- Có một số chức năng chưa được triển khai vì thuộc phần optional của dề tài. (Ví dụ: CRUD NXB, Tác giả...)

---

# 4. Automation Test

## Mục tiêu

Tự động hóa quy trình kiểm thử giao diện bằng Selenium.


## Nội dung kiểm thử

### Admin Flow

- Authentication
- Authorization
- Category CRUD
- Borrow Rule
- Report Dashboard

### Librarian Flow

- Đăng nhập
- Quản lý mượn/trả sách
- Quản lý đặt trước sách

### Reader Flow

- Đăng nhập
- Xem sách
- Tìm kiếm sách
- Mượn sách
- Đặt trước sách
- Theo dõi lịch sử mượn

## Kết quả

- Hầu hết test pass thành công
- Hệ thống hoạt động ổn định
- Một số test phụ thuộc dữ liệu database
- Trong phần Test Librarian liên quan đến chức năng Duyệt Trả sách, có vấn đề với bất đồng nhất giữa Selenium và React state không được cập nhật mặc dù input đã có value. Chưa tìm ra được logic để fix.
---

# 5. Kết luận

Hệ thống eLibrary đã được kiểm thử bằng:

- Unit Test
- Manual Test
- Automation Test

Kết quả cho thấy hệ thống hoạt động tương đối ổn định và đáp ứng các chức năng chính.

## Hướng phát triển thêm

- Tăng độ bao phủ automation test nếu fix được lỗ hổng trong Test Librarian Automation.
- Tối ưu UI/UX

