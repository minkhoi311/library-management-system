# Kế hoạch kiểm thử (Test Plan)

## 1. Giới thiệu
Hệ thống Library Management System yêu cầu kiểm thử tự động và thủ công để đảm bảo chất lượng. Kế hoạch này mô tả phạm vi, nguồn lực, lịch trình và cách thực hiện.

## 2. Phạm vi
- **Tầng Backend:** Unit test cho serializers, views, permissions, fine logic. File test: `test_authentication.py`, `test_book.py`, `test_borrow_book.py`, `test_borrow_records.py`, `test_circulation.py`, `test_borrow_rules.py`, `test_catalog.py`. 
- **Tầng Frontend:** Unit test cho các component: Login, Register, ChangePassword, ProfileForm, ProtectedRoute.
- **E2E:** Selenium cho luồng Admin (CRUD Category, BorrowRule, Report) và Reader (Login, Search, Book Detail).
- **Manual:** 

## 3. Chiến lược
- BE: Pytest với DB riêng biệt, fixture độc lập, mock Cloudinary. Chạy bằng `pytest --cov=elibrary --cov-report=html`.
- FE: Vitest với mocking axios, AuthContext, react-router-dom. Chạy `npm test -- --coverage`.
- E2E: Selenium WebDriver, mỗi test dùng `fresh_driver` để cách ly. Chạy sau khi build FE và start server.
- Manual: Postman Runner, kiểm tra response status, body, phân quyền.

## 4. Lịch trình
- Unit test: thực hiện song song với phát triển.
- E2E: sau khi hoàn thành tất cả module.
- Manual: trước khi release.

## 5. Môi trường
- OS: Windows 10/11
- Python 3.13.2, Django 4.2, MySQL.
- Node.js 20 LTS, Chrome 120+.
- Các biến môi trường: `DATABASE_URL`, `CLOUDINARY_URL`.

## 6. Tiêu chí dừng
- Đạt coverage BE >= 90%, FE >= 90%.
- 100% test case pass.
- Không có lỗi severity Critical.