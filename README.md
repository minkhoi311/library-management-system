# Hệ Thống Quản Lý Thư Viện
## Mô tả 
Ứng dụng web Quản lý Thư viện được phát triển theo phương pháp Agile, có tích hợp chặt chẽ các hoạt động kiểm thử phần mềm như unit test, integration test và kiểm thử API nhằm đảm bảo chất lượng và độ ổn định của hệ thống. Hệ thống hỗ trợ các chức năng lõi như quản lý độc giả, danh mục sách, quy trình mượn/trả tài liệu và phân quyền người dùng (Độc giả, Thủ thư, Admin).

Hệ thống được thiết kế theo kiến trúc Client–Server phân tán. Phần Backend được phát triển bằng Python Django (kết hợp Django REST Framework) đảm nhiệm việc xử lý logic nghiệp vụ, quản lý cơ sở dữ liệu và cung cấp các RESTful API cho hệ thống. Phần Frontend được xây dựng bằng React Native nhằm mang lại giao diện người dùng (UI) trực quan, xử lý các tương tác mượt mà và giao tiếp với Backend thông qua các HTTP requests.
## Thành viên nhóm 
| MSSV       | Họ tên                 | Vai trò                                |
|------------|------------------------|----------------------------------------|
| 2351050084 | Lê Minh Khôi           | Project Manager - Developer Backend    |
| 2351050175 | Hà Nguyễn Minh Thư     | Developer Frontend                     |
| 2251010013 | Nguyễn Đặng Ngọc Chi   | QA/Tester                              |
| 1954052059 | Phạm Ngọc Mỹ           | Developer Backend                      |
## Công nghệ sử dụng
 - Backend: Python Django
 - Frontend: React JS + Vite
 - Database: MySql
## Cài đặt và chạy 
### Yêu cầu- Python - 3.10 +
### Chạy Backend 
#### 1. Tạo môi trường venv và active
cd backend <br>
python -m venv venv <br>
Kích hoạt môi trường:  .\venv\Scripts\activate <br>
#### 2. Cài thư viện và run
cd backend <br>
run_django.sh <br>
python import_data.py (để tạo database cho hệ thống) <br>
Tạo applications cho Oauth2: BASE_URL + /o/applications <br>
python manage.py runserver<br>
(Chú ý setting database trong settings.py)
### Chạy Frontend (nếu dùng React) 
#### 1. Cài Node.js# (phiên bản LTS, ví dụ 18 hoặc 20)
   https://nodejs.org
#### 2. Cài dependencies và run
   cd frontend<br>
   npm install <br>
   Vào file Login.jsx chỉnh sửa lại client_id và client_secret được tạo từ OAuth2
   npm run dev (vite)
### Truy cập
- Frontend: http://localhost:5173 ( Vite)
- Backend API: http://localhost:8080 
## Demo 
https://docs.google.com/document/d/1rGhlnEHPmn9kOwm8-oNWuS4T278bOD-6bgn1ZoU5wrI
## Tài liệu
- [Phân tích yêu cầu](docs/requirements.md) 
- [Database Design](docs/database-design.md) 
- [Test Plan](docs/test-plan.md) 
- [API Documentation](docs/api-docs.md) 
