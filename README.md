# Hệ Thống Quản Lý Thư Viện
## Mô tả 
Ứng dụng web quản lý trung tâm ngoại ngữ được phát triển theo quy trình Agile, có tích hợp các hoạt động kiểm thử phần mềm như unit test, integration test và kiểm thử API nhằm đảm bảo chất lượng và độ ổn định của hệ thống. Hệ thống hỗ trợ các chức năng chính như quản lý học viên, khóa học, lớp học và phân quyền người dùng.
Hệ thống được xây dựng theo mô hình Client–Server. Phần Backend được phát triển bằng Spring Boot, đảm nhiệm việc xử lý logic nghiệp vụ và cung cấp các RESTful API cho hệ thống. Phần Frontend được xây dựng bằng ReactJS kết hợp với Thymeleaf để tạo giao diện người dùng và thực hiện giao tiếp với Backend thông qua các HTTP requests.
## Thành viên nhóm 
| MSSV       | Họ tên                 | Vai trò                                |
|------------|------------------------|----------------------------------------|
| 2351050084 | Lê Minh Khôi           | Project Manager - Developer Backend    |
| 2351050175 | Hà Nguyễn Minh Thư     | Developer Frontend                     |
| 2251010013 | Nguyễn Đặng Ngọc Chi   | QA/Tester                              |
| 1954052059 | Phạm Ngọc Mỹ           | Developer Backend                      |
## Công nghệ sử dụng
 - Backend: Spring Boot 
 - Frontend: React / Thymeleaf 
 - Database: PostgreSQL x
## Cài đặt và chạy 
### Yêu cầu- Java 17+ - Node.js 18+ (nếu dùng React) - PostgreSQL 
### Chạy Backend 
cd backend 
./mvnw spring-boot:run 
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