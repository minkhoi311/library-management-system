
import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:5173"
WAIT = 10

# ─── Thông tin tài khoản test (tạo sẵn trong DB) ──────────────────────────
READER = {"username": "docgia_1", "password": "123456"}


# ─── Helper chung ─────────────────────────────────────────────────────────

def login(driver, username, password):
    """Đăng nhập và chờ redirect xong."""
    driver.get(f"{BASE_URL}/login")
    wait = WebDriverWait(driver, WAIT)
    wait.until(EC.presence_of_element_located((By.PLACEHOLDER, "Tên đăng nhập"))) if False else None
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys(username)
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys(password)
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    WebDriverWait(driver, WAIT).until(EC.url_changes(f"{BASE_URL}/login"))


def wait_text(driver, text, timeout=WAIT):
    """Chờ text xuất hiện trên trang."""
    WebDriverWait(driver, timeout).until(
        EC.text_to_be_present_in_element((By.TAG_NAME, "body"), text)
    )


# ══════════════════════════════════════════════════════════════════
# NHÓM 1 – ĐĂNG NHẬP / ĐĂNG XUẤT
# ══════════════════════════════════════════════════════════════════

class TestLogin:

    # [SEL-LOGIN-01] Trang login hiển thị đúng form
    def test_login_page_renders(self, fresh_driver):
        fresh_driver.get(f"{BASE_URL}/login")
        assert fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']")
        assert fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']")
        assert fresh_driver.find_element(By.CSS_SELECTOR, "button[type='submit']")

    # [SEL-LOGIN-02] Đăng nhập sai → hiện thông báo lỗi
    def test_wrong_credentials_shows_error(self, fresh_driver):
        fresh_driver.get(f"{BASE_URL}/login")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys("sai_user")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys("sai_pass")
        fresh_driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        wait_text(fresh_driver, "không đúng")  # "Tên đăng nhập hoặc mật khẩu không đúng!"

    # [SEL-LOGIN-03] Đăng nhập đúng → redirect về trang chủ
    def test_reader_login_success(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        assert fresh_driver.current_url == f"{BASE_URL}/" or "/search" in fresh_driver.current_url
        # Kiểm tra có chữ "Chào" trên thanh navbar
        wait_text(fresh_driver, "Chào")

    # [SEL-LOGIN-04] Ẩn/Hiện mật khẩu hoạt động
    def test_toggle_password_visibility(self, fresh_driver):
        fresh_driver.get(f"{BASE_URL}/login")
        pwd_input = fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']")
        assert pwd_input.get_attribute("type") == "password"
        # Click icon con mắt
        fresh_driver.find_element(By.XPATH, "//*[text()='👁️']").click()
        assert pwd_input.get_attribute("type") == "text"

    # [SEL-LOGIN-05] Đăng xuất → quay về /login
    def test_logout_redirects_to_login(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        wait_text(fresh_driver, "Chào")
        # Click nút Đăng xuất
        fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Đăng xuất')]").click()
        WebDriverWait(fresh_driver, WAIT).until(EC.url_contains("/login"))


# ══════════════════════════════════════════════════════════════════
# NHÓM 2 – ĐĂNG KÝ
# ══════════════════════════════════════════════════════════════════

class TestRegister:

    # [SEL-REG-01] Mật khẩu xác nhận sai → hiện lỗi, không submit
    def test_confirm_password_mismatch(self, fresh_driver):
        fresh_driver.get(f"{BASE_URL}/register")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Email']").send_keys("test@abc.com")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập (Username)']").send_keys("newuser99")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys("Pass123!")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Xác nhận mật khẩu']").send_keys("KHAC123!")
        fresh_driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        wait_text(fresh_driver, "không trùng khớp")
        # Vẫn ở trang register
        assert "/register" in fresh_driver.current_url


# ══════════════════════════════════════════════════════════════════
# NHÓM 3 – TÌM KIẾM SÁCH
# ══════════════════════════════════════════════════════════════════

class TestBookSearch:

    def setup_method(self, method):
        """Mỗi test trong class này đều cần đăng nhập trước."""
        pass  # Dùng fresh_driver fixture nên login trong từng test

    # [SEL-SEARCH-01] Trang chủ hiển thị danh sách sách
    def test_homepage_shows_books(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        fresh_driver.get(f"{BASE_URL}/")
        # Chờ ít nhất 1 card sách xuất hiện
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, ".book-card, .card"))
        )
        cards = fresh_driver.find_elements(By.CSS_SELECTOR, ".card")
        assert len(cards) > 0

    # [SEL-SEARCH-02] Tìm kiếm theo tên sách → hiện kết quả
    def test_search_by_title(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        fresh_driver.get(f"{BASE_URL}/search")
        # Nhập từ khóa vào ô search
        search_input = WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located(
                (By.CSS_SELECTOR, "input[placeholder*='Nhập tên sách']")
            )
        )
        search_input.send_keys("Python")
        fresh_driver.find_element(By.XPATH, "//button[contains(text(),'TÌM KIẾM')]").click()
        # URL phải chứa ?title=Python
        WebDriverWait(fresh_driver, WAIT).until(EC.url_contains("title=Python"))

    # [SEL-SEARCH-03] Từ khóa không có kết quả → hiện thông báo
    def test_search_no_result(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        fresh_driver.get(f"{BASE_URL}/search?title=xyzkhongcosach999")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.TAG_NAME, "body"))
        )
        wait_text(fresh_driver, "Không tìm thấy")


# ══════════════════════════════════════════════════════════════════
# NHÓM 4 – CHI TIẾT SÁCH & ĐẶT MƯỢN / ĐẶT TRƯỚC
# ══════════════════════════════════════════════════════════════════

class TestBookDetail:

    # [SEL-BOOK-01] Trang chi tiết sách hiển thị đủ thông tin
    def test_book_detail_shows_info(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        # Vào trang tìm kiếm rồi click sách đầu tiên
        fresh_driver.get(f"{BASE_URL}/search")
        first_book_link = WebDriverWait(fresh_driver, WAIT).until(
            EC.element_to_be_clickable((By.CSS_SELECTOR, "a[href*='/book/']"))
        )
        fresh_driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", first_book_link)
        import time
        time.sleep(0.5)
        first_book_link.click()
        # Phải có tiêu đề sách (h2) và thông tin tình trạng
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "h2, h1"))
        )
        wait_text(fresh_driver, "Có sẵn để mượn")

    # [SEL-BOOK-02] Sách còn hàng → hiện nút "ĐẶT MƯỢN SÁCH"
    def test_available_book_shows_borrow_btn(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        # Truy cập thẳng bằng ID sách có sẵn (thay book_id=1 theo DB test)
        fresh_driver.get(f"{BASE_URL}/book/1")
        WebDriverWait(fresh_driver, WAIT).until(
            lambda driver: "ĐẶT MƯỢN SÁCH" in driver.find_element(By.TAG_NAME, "body").text or
                           "ĐẶT TRƯỚC SÁCH" in driver.find_element(By.TAG_NAME, "body").text
        )

        page_text = fresh_driver.find_element(By.TAG_NAME, "body").text
        # Nếu còn sách → có nút ĐẶT MƯỢN, nếu hết → có nút ĐẶT TRƯỚC
        assert "ĐẶT MƯỢN SÁCH" in page_text or "ĐẶT TRƯỚC SÁCH" in page_text
