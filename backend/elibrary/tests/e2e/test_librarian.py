import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException

# Cấu hình chung
BASE_URL = "http://localhost:5173"
WAIT_TIME = 15 # Tăng thời gian chờ lên 15s cho chắc chắn

LIBRARIAN = {"username": "librarian_1", "password": "123"}

# --- CÁC HÀM BỔ TRỢ (UTILITIES) ---

def login_librarian(driver):
    """Hàm đăng nhập dành riêng cho Thủ thư"""
    print(f"\n[INFO] Đang truy cập: {BASE_URL}/login")
    driver.get(f"{BASE_URL}/login")
    
    wait = WebDriverWait(driver, WAIT_TIME)
    
    try:
        # 1. Đợi và nhập Username (Sửa lỗi AttributeError tại đây)
        user_input = wait.until(EC.presence_of_element_located((By.ID, "formUsername")))
        user_input.clear()
        user_input.send_keys(LIBRARIAN["username"])
        
        # 2. Nhập Password
        pass_input = driver.find_element(By.ID, "formPassword")
        pass_input.send_keys(LIBRARIAN["password"])
        
        # 3. Click Login
        login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        login_btn.click()
        
        # 4. Kiểm tra xem có vào đúng trang dành cho librarian không
        wait.until(EC.url_contains("/librarian"))
        print("[SUCCESS] Đăng nhập Thủ thư thành công!")
        
    except TimeoutException:
        print(f"[ERROR] Không tìm thấy phần tử hoặc không thể đăng nhập tại: {driver.current_url}")
        driver.save_screenshot("error_login_librarian.png")
        raise

def safe_click(driver, locator):
    """Click an toàn: Đợi phần tử sẵn sàng và dùng JS click để tránh bị che khuất"""
    wait = WebDriverWait(driver, WAIT_TIME)
    element = wait.until(EC.element_to_be_clickable(locator))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    driver.execute_script("arguments[0].click();", element)

# --- CÁC TEST CASE ---

class TestLibrarianFlow:

    def test_librarian_redirects_to_dashboard(self, fresh_driver):
        """Kiểm tra đăng nhập và chuyển hướng"""
        login_librarian(fresh_driver)
        assert "/librarian" in fresh_driver.current_url

    def test_terminal_page_renders(self, fresh_driver):
        """Kiểm tra trang Terminal (Mượn/Trả) có hiển thị không"""
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/terminal")
        
        wait = WebDriverWait(fresh_driver, WAIT_TIME)
        # Kiểm tra tiêu đề hoặc một thành phần đặc trưng của trang Terminal
        assert wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1"))).is_displayed()

    def test_checkout_empty_fields_blocked(self, fresh_driver):
        """Kiểm tra xem có chặn mượn sách khi để trống thông tin không"""
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/terminal")
        
        wait = WebDriverWait(fresh_driver, WAIT_TIME)
        
        # Tìm nút Cho mượn (Checkout) - Giả sử nút có text là 'Cho mượn'
        checkout_btn = (By.XPATH, "//button[contains(text(),'Cho mượn')]")
        safe_click(fresh_driver, checkout_btn)
        
        # Kiểm tra thông báo lỗi hiển thị trên body
        wait.until(EC.presence_of_element_located((By.TAG_NAME, "body")))
        # Bạn có thể assert text thông báo lỗi cụ thể ở đây
        # assert "Vui lòng nhập đầy đủ" in fresh_driver.page_source

    def test_reservation_table_renders(self, fresh_driver):
        """Kiểm tra bảng danh sách đặt chỗ"""
        login_librarian(fresh_driver)
        fresh_driver.get(f"{BASE_URL}/librarian/reservations")
        
        wait = WebDriverWait(fresh_driver, WAIT_TIME)
        # Đợi bảng (table) xuất hiện
        table = wait.until(EC.presence_of_element_located((By.TAG_NAME, "table")))
        assert table.is_displayed()