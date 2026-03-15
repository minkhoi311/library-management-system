# Đề Xuất Đề Tài Bài Tập Lớn 

## 1. Thông Tin Nhóm 
- **Nhóm:** 2
- **Thành viên:** Lê Minh Khôi, Hà Nguyễn Minh Thư, Nguyễn Đặng Ngọc Chi, Phạm Ngọc Mỹ
- **GVHD:** ThS. Võ Việt Khoa

## 2. Thông Tin Đề Tài 
- **Tên đề tài:** Hệ Thống Quản Lý Thư Viện (Library Management)
- **Mô tả ngắn:** Số hóa quy trình quản lý sách, mượn trả và tự động hóa tính phí phạt khi trả sách trễ hạn
- **Đối tượng sử dụng:** Độc giả (End User), Thủ thư (Business User), Quản trị viên (Admin)

## 3. Tính Năng Chính (MVP)
### Độc giả (3 tính năng)
- Tìm kiếm sách theo tiêu đề, tác giả, danh mục
- Xem chi tiết sách và tình trạng thực tế
-  Đặt trước sách nếu sách đã hết

### Thủ thư (3 tính năng) 
- Check-out sách cho độc giả
- Check-in sách trả
- Xử lý hàng chờ đặt trước

### Quản trị viên (3 tính năng) 
- Quản lý danh mục sách và tình trạng kho, thông tin tác giả, nhà xuất bản
- Cấu hình quy định (số ngày mượn, phí phạt)
- Báo cáo và thống kê


## 4. Công Nghệ Sử Dụng
- **Backend:** Python Django
- **Database:** MySQL
- **Frontend:** ReactJS
- **Testing:** Pytest (Backend), Jest/Vitest (Frontend), Google Sheets(Manual Test), Postman (API Automation Test)

## 5. Phân Công Công Việc 
| Thành viên | Vai trò | Công việc chính | Timeline |
|---|---|---|---|
| **Lê Minh Khôi** | PM/Dev | Quản lý dự án, thiết kế DB, API Backend cốt lõi | Week 1-10 |
| **Hà Nguyễn Minh Thư** | FE Dev | Phát triển UI/UX Frontend, tích hợp API | Week 4-10 |
| **Nguyễn Đặng Ngọc Chi** | QA/Tester | Lập Test Plan, Test Cases, thực hiện Unit Test & Manual Test | Week 1-10 |
| **Phạm Ngọc Mỹ** | BE Dev | Phát triển API Backend, xử lý phân quyền Security Rules | Week 3-10 |

## 6. Timeline 
- **Week 1-2:** Analysis & Design (Phân tích yêu cầu và Use cases)
- **Week 3:** Thiết kế Database, API design và Test strategy
- **Week 4-7:** Backend Development (Basic APIs, Authentication, Business logic)
- **Week 8-9:** Frontend Development & Testing (UI components, Bug fixes)
- **Week 10:** Documentation & Presentation (Nộp bài và bảo vệ)
