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
 - Backend: Python Django, Javascripts
 - Frontend: React Native
 - Database: MySql
## Cài đặt và chạy 
### Yêu cầu- Python - 3.10 +
### Chạy Backend 

### Chạy Frontend (nếu dùng React) 
cd frontend 
npm install 
npm start 
### Truy cập
- Frontend: http://localhost:3000 
- Backend API: http://localhost:8080 
## Demo 
[Link video demo hoặc screenshots] 
## Tài liệu
- [Phân tích yêu cầu](docs/requirements.md) 
- [Database Design](docs/database-design.md) 
- [Test Plan](docs/test-plan.md) 
- [API Documentation](docs/api-docs.md) 