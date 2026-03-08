# SOFTWARE REQUIREMENTS SPECIFICATION
## library-management-system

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



