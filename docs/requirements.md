# SOFTWARE REQUIREMENTS SPECIFICATION
## library-management-system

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

**FR04: Gia hạn sách (Renew Borrowed Book)**  
  Hệ thống cho phép độc giả gia hạn thời gian mượn sách.

**FR05: Xem lịch sử mượn (View Borrow History)**  
  Hệ thống cho phép độc giả xem lịch sử mượn sách.

---

## Thủ Thư (Business User)

**FR06: Check-out Book**  
  Thủ thư có thể cho độc giả mượn sách bằng nhập liệu (Ví dụ: nhập mã độc giả và mã sách).

**FR07: Check-in Book**  
  Thủ thư có thể cập nhật trạng thái sách khi độc giả trả sách.

**FR08: Xử lý đặt trước (Process Reservations)**  
  Thủ thư có thể xử lý các yêu cầu đặt trước sách.

**FR09: Tính phí phạt (Calculate Fine)**  
  Thủ thư được tính phí phạt online nếu độc giả trả sách trễ hạn.

---

## Admin

**FR10: Quản lý danh mục (Manage Categories)**  
  Admin có thể quản lý danh mục sách (thêm, sửa, xóa).

**FR11: Cấu hình quy định (Configure Library Rules)**  
  Admin có thể thiết lập quy định thư viện (thời gian mượn, phí phạt).

**FR12: View Reports**  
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

## WF03: Return Book
1. Độc giả trả sách.  
2. Thủ thư check-in sách trong hệ thống.  
3. Hệ thống cập nhật trạng thái sách.  
4. Nếu sách trả trễ, hệ thống tính phí phạt.  
5. Độc giả thanh toán phí phạt (nếu có).  

## WF04: Admin Management
1. Admin đăng nhập vào hệ thống.  
2. Admin quản lý danh mục sách và quy định.  
3. Hệ thống lưu thay đổi và cập nhật cơ sở dữ liệu.  

## WF05: View Reports
1. Admin đăng nhập vào hệ thống.  
2. Admin truy cập Report Dashboard.  
3. Hệ thống hiển thị các báo cáo thống kê.  
