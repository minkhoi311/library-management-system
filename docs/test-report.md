# TEST REPORT
# library-management-system
---
## 1. Giới thiệu
Tài liệu này tổng hợp kết quả kiểm thử của hệ thống eLibrary bao gồm:

- Unit Test (Backend & Frontend)
- Automation Test (E2E)
- Manual Test

Mục tiêu nhằm đảm bảo các chức năng của hệ thống hoạt động đúng, ổn định và đáp ứng yêu cầu.

---

# 2. Unit Test & Automation Test

## Công cụ
- **Backend + E2E:** Pytest + pytest-cov + Selenium WebDriver
- **Frontend:** Vitest + React Testing Library

## Tổng số test case thực tế
- **Backend (bao gồm cả E2E):** 145 test case
- **Frontend:** 48 test case

## Các file test chính (Backend)

| File | Chức năng kiểm thử |
|---|---|
| `test_authentication.py` | Đăng ký, đăng nhập, OAuth2, đổi mật khẩu, profile |
| `test_book.py` | Lọc sách theo tiêu đề, danh mục |
| `test_borrow_book.py` | Logic mượn sách (hết hàng, trùng lặp, phân quyền) |
| `test_borrow_records.py` | Phân quyền xem danh sách phiếu mượn, lọc theo trạng thái |
| `test_borrow_rules.py` | API cấu hình BorrowRule & Dashboard thống kê |
| `test_catalog.py` | CRUD Category, kiểm tra dữ liệu sách, phân trang |
| `test_circulation.py` | Luồng checkout, checkin (trả sách, phạt) |
| `test_reservations.py` | Tạo và duyệt đơn đặt trước |
| `e2e/test_admin.py` | E2E Admin: CRUD Category, BorrowRule, Report |
| `e2e/test_librarian.py` | E2E Librarian: Checkout, Checkin, Reservation |
| `e2e/test_reader.py` | E2E Reader: Login, Search, Book Detail |

## Kết quả
- **Backend + E2E:** 145/145 test cases **PASSED** (100%)
- **Coverage Backend:** **92%** (bao phủ models, serializers, views, permissions)
- **Frontend:** 48/48 test cases **PASSED** (100%)
- **Coverage Frontend:** Statements ~90%, Lines ~92%

---

# 3. Manual Test
- 99 test cases được thiết kế và thực thi một phần qua Google Sheets & Postman.
- Các chức năng chính hoạt động đúng; một số case N/A do phụ thuộc dữ liệu hoặc chưa hoàn thiện tính năng phụ.

---

# 4. Kết luận

Hệ thống eLibrary đã được kiểm thử toàn diện qua 3 tầng. Các chỉ số đều đạt và vượt yêu cầu môn học, đảm bảo chất lượng và độ tin cậy của sản phẩm.