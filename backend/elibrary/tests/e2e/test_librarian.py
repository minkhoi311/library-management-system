"""
test_librarian.py – Thủ thư: Đăng nhập, Duyệt đơn mượn online, Duyệt đặt trước.
"""

import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:5173"
WAIT = 20

LIBRARIAN = {"username": "thuthu01", "password": "123456"}

def login_librarian(driver):
    driver.get(f"{BASE_URL}/login")
    wait = WebDriverWait(driver, 10)
    
    try:
        # 1. Chờ trang ổn định và tìm ô nhập (Dùng placeholder y hệt nhóm)
        # Sử dụng visibility_of_element_located thay vì presence để chắc chắn nó không bị che
        username_input = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']")))
        password_input = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']")

        # 2. Xóa sạch ô nhập trước khi gõ (Đề phòng React tự điền linh tinh)
        username_input.clear()
        username_input.send_keys("thuthu01")
        
        password_input.clear()
        password_input.send_keys("123456")

        # 3. CLICK NÚT - Đây là chỗ hay lỗi nhất
        submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        
        # Mẹo: Thử click bình thường, nếu không được thì dùng JavaScript click "xuyên thấu"
        try:
            submit_btn.click()
        except:
            driver.execute_script("arguments[0].click();", submit_btn)

        # 4. Đợi URL thay đổi (Xác nhận đã vào được Dashboard)
        wait.until(EC.url_contains("/librarian"))
        print("Đăng nhập thành công!")

    except Exception as e:
        print(f"Lỗi rồi: {e}")
        # Nếu lỗi, dừng lại 10 giây để bạn kịp nhìn màn hình xem nó đang kẹt ở đâu
        import time
        time.sleep(10)
        raise e




#def login_librarian(driver):
   # driver.get(f"{BASE_URL}/login")
    
    
     #Nhưng dùng wait.until để máy có thời gian load trang
   # driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys(LIBRARIAN["username"])
   # driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys(LIBRARIAN["password"])
   # driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
   # WebDriverWait(driver, WAIT).until(EC.url_contains("/librarian"))


def wait_text(driver, text, timeout=WAIT):
    WebDriverWait(driver, timeout).until(
        EC.text_to_be_present_in_element((By.TAG_NAME, "body"), text)
    )


# ══════════════════════════════════════════════════════════════════
# NHÓM 1 – ĐĂNG NHẬP THỦ THƯ
# ══════════════════════════════════════════════════════════════════

class TestLibrarianLogin:

    # [LIB-01] Đăng nhập → redirect /librarian, thấy dashboard
    def test_librarian_redirects_to_dashboard(self, fresh_driver):
        login_librarian(fresh_driver)
        assert "/librarian" in fresh_driver.current_url
        wait_text(fresh_driver, "Thủ thư")

    # [LIB-02] Sidebar có đủ menu của thủ thư
    def test_sidebar_menus_visible(self, fresh_driver):
        login_librarian(fresh_driver)
        wait_text(fresh_driver, "Duyệt đặt trước")
        wait_text(fresh_driver, "Check-in")
        wait_text(fresh_driver, "Check-out")


# ══════════════════════════════════════════════════════════════════
# NHÓM 2 – DUYỆT ĐƠN MƯỢN ONLINE (OnlineBorrowPage)
# ══════════════════════════════════════════════════════════════════

class TestOnlineBorrowPage:

    # [LIB-03] Trang duyệt đơn online render đúng tiêu đề và bảng
    def test_page_renders(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        wait_text(fresh_driver, "DUYỆT ĐƠN MƯỢN ONLINE")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "table"))
        )

    # [LIB-04] Bảng có đúng các cột cần thiết
    def test_table_has_correct_columns(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        wait_text(fresh_driver, "Mã Đơn")
        wait_text(fresh_driver, "Sách")
        wait_text(fresh_driver, "Độc giả")
        wait_text(fresh_driver, "Trạng thái")
        wait_text(fresh_driver, "Hành động")

    # [LIB-05] Nếu có đơn UNBORROW → badge "Chờ giao sách" và nút Duyệt
    def test_unborrow_shows_badge_and_button(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "tbody tr"))
        )
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        if "Chờ giao sách" in body:
            assert fresh_driver.find_element(
                By.XPATH, "//button[contains(text(),'Duyệt')]"
            )

    # [LIB-06] Không có đơn nào → hiện thông báo rỗng
    def test_empty_state(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "tbody"))
        )
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        assert "Chờ giao sách" in body or "Chưa có đơn" in body


# ══════════════════════════════════════════════════════════════════
# NHÓM 3 – DUYỆT ĐẶT TRƯỚC (ReservationPage)
# ══════════════════════════════════════════════════════════════════

class TestReservationPage:

    # [LIB-07] Trang đặt trước render đúng tiêu đề và bảng
    def test_page_renders(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/reservations")
        wait_text(fresh_driver, "THỦ THƯ - QUẢN LÝ ĐẶT TRƯỚC")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "table"))
        )

    # [LIB-08] Bảng có đủ cột
    def test_table_has_correct_columns(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/reservations")
        wait_text(fresh_driver, "Sách")
        wait_text(fresh_driver, "Độc giả")
        wait_text(fresh_driver, "Trạng thái")

    # [LIB-09] Đơn PENDING có nút Duyệt và Từ chối
    def test_pending_has_action_buttons(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/reservations")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "tbody"))
        )
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        if "Chờ xử lý" in body:
            assert fresh_driver.find_element(By.XPATH, "//button[text()='Duyệt']")
            assert fresh_driver.find_element(By.XPATH, "//button[text()='Từ chối']")

    # [LIB-10] Đơn đã duyệt (FULFILLED) không có nút hành động
    def test_fulfilled_has_no_action_buttons(self, fresh_driver):
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/reservations")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "tbody"))
        )
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        if "Đã duyệt" in body:
            wait_text(fresh_driver, "Đã xử lý")
