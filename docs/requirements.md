# SOFTWARE REQUIREMENTS SPECIFICATION
## library-management-system

## 1.1 Purpose

Hệ thống được xây dựng giúp lưu trữ và quản lý dữ liệu trong thời gian dài một cách an toàn và có tổ chức. Nhờ đó, thông tin có thể được tra cứu, cập nhật và sử dụng thuận tiện, đồng thời hạn chế nguy cơ mất mát dữ liệu so với phương pháp quản lý thủ công.

Đối với nhóm người dùng là thủ thư, hệ thống hỗ trợ quản lý quá trình mượn và trả sách của độc giả, quản lý và lưu trữ thông tin của người đọc, thực hiện quản lý quá trình thu các khoản phí như phí trễ hạn hoặc các khoản phí khác theo quy định của thư viện. Đối với độc giả, hệ thống tạo điều kiện thuận lợi trong việc tra cứu sách, đăng ký đặt trước tài liệu, gia hạn thời gian mượn sách và thực hiện thanh toán phí theo quy định của thư viện. Bên cạnh đó, hệ thống còn hỗ trợ Admin trong việc quản lý các danh mục thông tin, thiết lập các quy định vận hành của thư viện và cung cấp các báo cáo nhằm hỗ trợ tăng cường hiệu quả vận hành và nâng cao chất lượng quản lý của thư viện.

## 1.2 Scope

Hệ thống bao gồm các chức năng phục vụ cho ba nhóm người dùng chính: Admin, thủ thư, độc giả.

Hệ thống cho phép thủ thư thực hiện các thao tác liên quan đến sách như xem thông tin quá trình mượn và trả sách, đặt trước sách cho độc giả. Độc giả có thể tìm kiếm sách, xem thông tin của sách, tình trạng tồn kho của sách và có thể đặt trước sách nếu không có sẵn tại thư viện. Admin quản lý danh mục sách, quản lý quy định thư viện (số ngày mượn, số lần mượn tối đa...), xem các báo cáo thống kê.

---
# 2. Overall Description

## 2.1 Product Perspective

Hệ thống quản lý thư viện sách là một ứng dụng phần mềm quản lý (Library Management System) được xây dựng trên nền tảng web-based application, sử dụng cơ sở dữ liệu (database) để lưu trữ và quản lý thông tin sách, độc giả và lịch sử mượn – trả. Hệ thống cung cấp các chức năng như CRUD dữ liệu sách, quản lý người dùng với cơ chế authentication và role-based access control, tìm kiếm sách, theo dõi giao dịch mượn trả và tạo báo cáo. Ngoài ra, hệ thống có thể có API kết nối hệ thống khác, và email notification service để nhắc hạn trả sách, giúp nâng cao hiệu quả quản lý và trải nghiệm người dùng.

## 2.2 System Overview

Hệ thống quản lý thư viện sách là một hệ thống phần mềm được phát triển nhằm hỗ trợ quản lý và tổ chức các hoạt động trong thư viện một cách hiệu quả. Hệ thống cho phép quản lý thông tin sách, độc giả và các giao dịch mượn – trả thông qua một giao diện web thân thiện với người dùng.

Các chức năng chính của hệ thống bao gồm:
* Độc giả": có thể tìm kiếm sách, mượn sách, đặt trước sách, xem lịch sử mượn sách.

* Thủ thư: có thể tìm kiếm sách, quản lý mượn/trả/đặt trước sách của độc giả, tính phí phạt online (nếu trễ hạn trả, sách bị hư hỏng).

* Admin: có thể quản lý sách/danh mục sách, cấu hình quy định, xem báo cáo thống kê. Có quyền truy cập cao nhất trong hệ thống.

Tất cả dữ liệu được lưu trữ và xử lý trong cơ sở dữ liệu, giúp đảm bảo tính nhất quán và dễ dàng quản lý. Hệ thống góp phần nâng cao hiệu quả vận hành thư viện và cải thiện trải nghiệm của người sử dụng.

## 2.3 User Roles

| Role | Description |
|------|------------|
| Admin | Quản trị hệ thống, có quyền cao nhất để cấu hình, phân quyền, giám sát. |
| Business User (Thủ thư) | Người dùng nghiệp vụ, quản lý dữ liệu và quy trình, thường liên quan đến vận hành. |
| End User (Độc giả) | Người dùng cuối, sử dụng hệ thống để thực hiện các chức năng chính (tra cứu, mượn/trả, đăng ký…) |

## 2.4 Assumptions & Constraints

- Hệ thống quản lý thư viện sách được xây dựng với giả định rằng thư viện có sẵn hạ tầng công nghệ thông tin như máy tính và kết nối Internet để vận hành web-based application. 
- Người dùng (thủ thư và độc giả) có tài khoản đăng nhập và kiến thức cơ bản về sử dụng máy tính. 
- Tất cả dữ liệu về sách, độc giả và giao dịch mượn/trả được lưu trữ trong cơ sở dữ liệu (database) của hệ thống.
### Constraints
- Hệ thống phải chạy trên nền tảng web (web-based system).
- Dữ liệu phải được lưu trữ trong cơ sở dữ liệu (database).
- Hệ thống phải đảm bảo bảo mật dữ liệu (data security) và phân quyền truy cập (access control).
- Phần mềm phải tương thích với máy tính và trình duyệt web hiện có của thư viện.

---

# 3. System Features (Functional Requirements)

## 1. Nhóm tính năng cho Độc giả (User/Reader)
Tra cứu sách (Search & Catalog): Tìm kiếm sách theo tiêu đề, tác giả, thể loại. Hệ thống hiển thị trạng thái sách (Còn/Hết).
Quản lý mượn/trả cá nhân: Xem lịch sử mượn sách, danh sách sách đang giữ và ngày hết hạn.
Đặt chỗ (Reservation): Đăng ký giữ chỗ trước cho những cuốn sách đang được người khác mượn.

## 2. Nhóm tính năng Quản lý (Admin/Librarian)
Quản lý danh mục (Catalog Management): Thêm, sửa, xóa thông tin sách, tác giả, nhà xuất bản. (Django Admin Interface)
Quản lý lưu thông (Circulation Management): Thực hiện nghiệp vụ cho mượn và nhận trả sách.
Quản lý quy tắc mượn (Borrowing Rules): Thiết lập thời gian mượn, mức phí phạt quá hạn.
Quản lý độc giả (Member Management): Quản lý thông tin cá nhân và tình trạng hoạt động của thành viên. (Django Admin Interface)
Xử lý vi phạm (Fine Management): Tính toán tự động tiền phạt quá hạn và ghi nhận thanh toán từ độc giả.

## 3. Nhóm tính năng Hệ thống & Báo cáo
Báo cáo & Thống kê: Tự động báo cáo về những đầu sách được mượn nhiều nhất, danh sách độc giả nợ sách.
Xác thực & Phân quyền: Đảm bảo chỉ người có thẩm quyền mới được truy cập vào các tính năng quản trị.

---
# 4. Functional Requirements

## Độc Giả (End User)

**FR01: Tìm kiếm sách (Search Book)**  
  Hệ thống cho phép độc giả tìm kiếm sách theo tên sách, tác giả hoặc danh mục.

**FR02: Xem chi tiết sách (View Book Details)**  
  Hệ thống hiển thị thông tin chi tiết của sách bao gồm:  
  - Tiêu đề  
  - Tác giả  
  - Danh mục  
  - Tình trạng sách (available/borrowed)

**FR03: Đặt trước sách (Reserve Book)**  
  Hệ thống cho phép độc giả đặt trước sách nếu sách đang được mượn.

**FR04: Xem lịch sử mượn (View Borrow History)**  
  Hệ thống cho phép độc giả xem lịch sử mượn sách.

---

## Thủ Thư (Business User)

**FR05: Check-in Book**  
  Thủ thư có thể cập nhật trạng thái sách khi độc giả trả sách, đồng thời xem phí phạt (nếu có).

**FR06: Check-out Book**  
  Thủ thư có thể cho độc giả mượn sách (cập nhật tồn kho).

**FR07: Xử lý đặt trước**  
  Thủ thư có thể xử lý các yêu cầu đặt trước sách.

---

## Admin

**FR08: Quản lý danh mục (Manage Categories)**  
  Admin có thể quản lý danh mục sách (thêm, sửa, xóa).

**FR09: Cấu hình quy định (Configure Library Rules)**  
  Admin có thể thiết lập quy định thư viện (thời gian mượn, phí phạt).

**FR10: View Reports**  
  Admin có thể xem báo cáo thống kê, ví dụ:  
  - Sách được mượn nhiều nhất  
  - Sách quá hạn thời gian mượn  
  - Số lượng sách đang mượn  

---

# 5. Main Workflow

## WF01: Tìm kiếm và Mượn sách
1. Độc giả truy cập hệ thống và tìm kiếm sách.  
2. Hệ thống hiển thị danh sách sách phù hợp.  
3. Nếu sách có sẵn, độc giả có thể yêu cầu mượn sách.  
4. Thủ thư check-out sách trong hệ thống.  
5. Hệ thống lưu giao dịch mượn sách và cập nhật trạng thái sách.  

## WF02: Đặt trước sách
1. Độc giả truy cập hệ thống và tìm kiếm sách.  
2. Hệ thống hiển thị sách đang được mượn.  
3. Độc giả chọn đặt trước sách.  
4. Hệ thống lưu yêu cầu đặt trước.  
5. Khi sách được trả, thủ thư sẽ thông báo cho độc giả.  

## WF03: Trả sách
1. Độc giả trả sách.  
2. Thủ thư kiểm tra tình trạng sách và phí phạt (nếu có).    
3. Nếu sách trả trễ, hệ thống tính phí phạt.  
4. Độc giả thanh toán phí phạt trước khi thủ thư check-in sách.
5. Hệ thống cập nhật trạng thái sách.  

## WF04: Admin Book Management
1. Admin đăng nhập vào hệ thống.  
2. Admin quản lý và tùy chỉnh danh mục của sách 
3. Hệ thống lưu thay đổi và cập nhật cơ sở dữ liệu.  

## WF05: Admin Regulation
1. Admin đăng nhập vào hệ thống.
1. Admin chọn vào quy định và tùy chỉnh các quy định
3. Hệ thống lưu thay đổi và cập nhật cơ sở dữ liệu.  

## WF05: View Reports
1. Admin đăng nhập vào hệ thống.  
2. Admin truy cập Report Dashboard.  
3. Hệ thống hiển thị các báo cáo thống kê.

---
# 6. Use Case Specification

## UC-01: Đăng ký và đăng nhập tài khoản
- **Tên**: Đăng ký và đăng nhập tài khoản
- **Mô tả**: Người dùng tạo tài khoản mới hoặc đăng nhập để sử dụng hệ thống.
- **Actor chính**: End User
- **Tiền điều kiện**: Người dùng chưa đăng nhập; hệ thống sẵn sàng tiếp nhận yêu cầu.
- **Hậu điều kiện**: Người dùng có tài khoản hợp lệ và được đăng nhập vào hệ thống.
- **Luồng sự kiện chính**:
  1. Người dùng chọn chức năng đăng ký hoặc đăng nhập.
  2. Người dùng nhập thông tin (email, mật khẩu, thông tin cá nhân).
  3. Hệ thống kiểm tra thông tin hợp lệ.
  4. Nếu hợp lệ, hệ thống tạo tài khoản hoặc cho phép đăng nhập.
- **Luồng sự kiện phụ (Alternate Flow)**:
  - 3a. Nếu thông tin không hợp lệ (email trùng, mật khẩu quá ngắn), hệ thống hiển thị thông báo lỗi.
  - 4a. Nếu đăng nhập sai mật khẩu, hệ thống từ chối và yêu cầu nhập lại.

## UC-02: Tìm kiếm sách
- **Tên**: Tìm kiếm sách
- **Mô tả**: Người dùng tìm sách theo tên, tác giả hoặc thể loại.
- **Actor chính**: End User
- **Tiền điều kiện**: Người dùng đã đăng nhập; cơ sở dữ liệu có dữ liệu sách.
- **Hậu điều kiện**: Hệ thống hiển thị danh sách kết quả phù hợp.
- **Luồng sự kiện chính**:
  1. Người dùng nhập từ khóa tìm kiếm.
  2. Hệ thống truy vấn cơ sở dữ liệu sách.
  3. Hệ thống hiển thị danh sách kết quả phù hợp.


## UC-03: Yêu cầu mượn sách
- **Tên**: Yêu cầu mượn sách
- **Mô tả**: Người dùng gửi yêu cầu mượn sách.
- **Actor chính**: End User
- **Tiền điều kiện**: Người dùng đã đăng nhập; sách còn trong kho.
- **Hậu điều kiện**: Yêu cầu mượn được ghi nhận và chuyển cho thủ thư xử lý.
- **Luồng sự kiện chính**:
  1. Người dùng chọn sách muốn mượn.
  2. Người dùng gửi yêu cầu mượn.
  3. Hệ thống ghi nhận yêu cầu và chuyển cho thủ thư.
- **Luồng sự kiện phụ (Alternate Flow)**:
  - 2a. Nếu người dùng chưa đăng nhập, hệ thống yêu cầu đăng nhập trước khi gửi yêu cầu.
  - 2a. Nếu người dùng đã mượn đúng cuốn sách đó, hệ thống thông báo đã có yêu cầu mượn.


## UC-04: Quản lý mượn/trả sách
- **Tên**: Quản lý mượn/trả sách
- **Mô tả**: Thủ thư duyệt yêu cầu mượn sách hoặc cập nhật trả sách.
- **Actor chính**: Business User
- **Tiền điều kiện**: Có yêu cầu mượn/trả từ người dùng.
- **Hậu điều kiện**: Yêu cầu được xác nhận hoặc từ chối; trạng thái sách được cập nhật.
- **Luồng sự kiện chính**:
  1. Thủ thư kiểm tra yêu cầu mượn/trả sách.
  2. Thủ thư xác nhận hoặc từ chối yêu cầu.


## UC-05: Quản lý danh mục
- **Tên**: Quản lý danh mục
- **Mô tả**: Admin có quyền xem, sửa, xóa danh mục/thể loại sách.
- **Actor chính**: Admin
- **Tiền điều kiện**: Admin đã đăng nhập; có dữ liệu danh mục.
- **Hậu điều kiện**: Danh mục được sửa hoặc xóa thành công.
- **Luồng sự kiện chính**:
  1. Admin chọn danh mục cần sửa/xóa.
  2. Admin thực hiện thao tác sửa/xóa.
  3. Hệ thống lưu thông tin mới
- **Luồng sự kiện phụ (Alternate Flow)**:
  - 2a. Nếu nhập sai định dạng quy định (ví dụ: nhập số âm cho quy định ngày mượn), hệ thống hiển thị thông báo lỗi.
  - 3a. Nếu thao tác không thành công (lỗi hệ thống), hệ thống hiển thị thông báo lỗi.


## UC-06: Xem báo cáo thống kê
- **Tên**: Xem báo cáo thống kê
- **Mô tả**: Admin được hệ thống tổng hợp báo cáo thống kê thời gian thực.
- **Actor chính**: Admin
- **Tiền điều kiện**: Admin đã đăng nhập; hệ thống có dữ liệu thống kê.
- **Hậu điều kiện**: Admin xem được báo cáo thống kê.
- **Luồng sự kiện chính**:
  1. Admin truy cập trang báo cáo thống kê.
  2. Hệ thống hiển thị báo cáo.
- **Luồng sự kiện phụ (Alternate Flow)**:
  - 2a. Nếu không có dữ liệu thống kê, hệ thống hiển thị thông báo "Chưa có dữ liệu".
  - 2b. Nếu lỗi hệ thống, báo cáo không hiển thị và hệ thống báo lỗi.
