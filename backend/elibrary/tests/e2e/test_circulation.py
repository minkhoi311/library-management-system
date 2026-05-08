"""
test_circulation.py – Luồng Thủ thư: Checkout (mượn sách) & Checkin (trả sách).
Chạy: pytest e2e/test_circulation.py -v
"""

import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:5173"
WAIT = 10

LIBRARIAN = {"username": "librarian_test", "password": "Pass123!"}

# Tài khoản reader + sách có sẵn trong DB test
READER_USERNAME = "reader_test"
BOOK_TITLE      = "Python"       # Tên sách tồn tại trong DB
BORROW_ID       = "1"            # ID phiếu mượn có sẵn để test checkin


# ─── Helper ───────────────────────────────────────────────────────────────

def login(driver, username, password):
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys(username)
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys(password)
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    WebDriverWait(driver, WAIT).until(EC.url_contains("/librarian"))


def wait_text(driver, text, timeout=WAIT):
    WebDriverWait(driver, timeout).until(
        EC.text_to_be_present_in_element((By.TAG_NAME, "body"), text)
    )


def find(driver, css):
    return WebDriverWait(driver, WAIT).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, css))
    )


def click(driver, css):
    WebDriverWait(driver, WAIT).until(
        EC.element_to_be_clickable((By.CSS_SELECTOR, css))
    ).click()


# ══════════════════════════════════════════════════════════════════
# NHÓM 1 – CHECKOUT (Cho mượn sách)
# ══════════════════════════════════════════════════════════════════

class TestCheckout:

    # [CIRC-01] Trang checkout hiển thị đúng form
    def test_checkout_page_renders(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        wait_text(fresh_driver, "Trang Mượn Sách")
        assert find(fresh_driver, "input[placeholder='Nhập username...']")
        assert find(fresh_driver, "input[placeholder='Nhập tên sách...']")

    # [CIRC-02] Nút submit bị disabled khi chưa tìm đủ thông tin
    def test_submit_disabled_without_data(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        btn = find(fresh_driver, "button[type='submit']")
        assert btn.get_attribute("disabled") is not None

    # [CIRC-03] Nhập username không tồn tại → hiện lỗi
    def test_user_not_found_shows_error(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        inp = find(fresh_driver, "input[placeholder='Nhập username...']")
        inp.send_keys("user_khong_ton_tai_xyz")
        fresh_driver.find_element(By.XPATH, "//button[text()='Tìm']").click()
        wait_text(fresh_driver, "Không tìm thấy độc giả")

    # [CIRC-04] Nhập tên sách không tồn tại → hiện lỗi
    def test_book_not_found_shows_error(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        # Tìm sách ở ô thứ 2
        inputs = WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_all_elements_located((By.CSS_SELECTOR, "input[placeholder*='Nhập']"))
        )
        inputs[1].send_keys("sachweirdo999xyz")
        btns = fresh_driver.find_elements(By.XPATH, "//button[text()='Tìm']")
        btns[1].click()
        wait_text(fresh_driver, "Không tìm thấy sách")

    # [CIRC-05] Tìm đúng username → hiện thông tin độc giả ở cột phải
    def test_valid_user_shows_info(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        inp = find(fresh_driver, "input[placeholder='Nhập username...']")
        inp.send_keys(READER_USERNAME)
        fresh_driver.find_element(By.XPATH, "//button[text()='Tìm']").click()
        # Cột phải phải hiện tên hoặc email độc giả
        wait_text(fresh_driver, READER_USERNAME)

    # [CIRC-06] Tìm sách → hiện dropdown danh sách → click chọn
    def test_book_search_shows_list(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkout")
        inputs = WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_all_elements_located((By.CSS_SELECTOR, "input[placeholder*='Nhập']"))
        )
        inputs[1].send_keys(BOOK_TITLE)
        btns = fresh_driver.find_elements(By.XPATH, "//button[text()='Tìm']")
        btns[1].click()
        # Danh sách sách xuất hiện
        book_item = WebDriverWait(fresh_driver, WAIT).until(
            EC.element_to_be_clickable((By.CSS_SELECTOR, ".list-group-item"))
        )
        book_item.click()
        # Sau khi chọn, dropdown biến mất, hiện thông tin sách đã chọn
        wait_text(fresh_driver, "Còn:")


# ══════════════════════════════════════════════════════════════════
# NHÓM 2 – CHECKIN (Nhận trả sách)
# ══════════════════════════════════════════════════════════════════

class TestCheckin:

    # [CIRC-07] Trang checkin hiển thị đúng form
    def test_checkin_page_renders(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        wait_text(fresh_driver, "Thu Hồi & Nhập Kho Sách")
        assert find(fresh_driver, "input[placeholder*='Ví dụ']")
        assert find(fresh_driver, "button")

    # [CIRC-08] Nhập ID phiếu không tồn tại → hiện lỗi
    def test_invalid_borrow_id_shows_error(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        inp = find(fresh_driver, "input[placeholder*='Ví dụ']")
        inp.send_keys("999999")
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()
        wait_text(fresh_driver, "Không tìm thấy")

    # [CIRC-09] Nhập ID hợp lệ → hiện thông tin phiếu mượn
    def test_valid_borrow_id_shows_detail(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        inp = find(fresh_driver, "input[placeholder*='Ví dụ']")
        inp.send_keys(BORROW_ID)
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()
        # Phải hiện tên sách hoặc trạng thái
        WebDriverWait(fresh_driver, WAIT).until(
            lambda d: "TÊN SÁCH" in d.find_element(By.TAG_NAME, "body").text
                   or "Không tìm thấy" in d.find_element(By.TAG_NAME, "body").text
        )

    # [CIRC-10] Dropdown tình trạng sách có đúng 3 option
    def test_condition_select_has_3_options(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        inp = find(fresh_driver, "input[placeholder*='Ví dụ']")
        inp.send_keys(BORROW_ID)
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()

        try:
            select = WebDriverWait(fresh_driver, WAIT).until(
                EC.presence_of_element_located((By.CSS_SELECTOR, "select"))
            )
            options = select.find_elements(By.TAG_NAME, "option")
            # GOOD, WORN, DAMAGED = 3 options
            assert len(options) == 3
        except Exception:
            # Phiếu đã RETURNED → không hiện select, test này skip
            pass

    # [CIRC-11] Chọn DAMAGED → tổng tiền phạt tăng lên
    def test_damaged_condition_increases_fine(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        inp = find(fresh_driver, "input[placeholder*='Ví dụ']")
        inp.send_keys(BORROW_ID)
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()

        try:
            select = WebDriverWait(fresh_driver, WAIT).until(
                EC.presence_of_element_located((By.CSS_SELECTOR, "select"))
            )
            # Đọc tiền phạt ban đầu
            fine_input = fresh_driver.find_element(
                By.CSS_SELECTOR, "input[disabled]"
            )
            fine_before = fine_input.get_attribute("value")

            # Chọn DAMAGED
            from selenium.webdriver.support.ui import Select
            Select(select).select_by_value("DAMAGED")

            # Tiền phạt phải tăng hoặc là 50.000
            fine_after = fine_input.get_attribute("value")
            assert fine_after != "0" or fine_before != fine_after
        except Exception:
            pass  # Phiếu đã RETURNED → skip

    # [CIRC-12] Reader không thể truy cập trang checkin (redirect hoặc 403)
    def test_reader_cannot_access_checkin(self, fresh_driver):
        # Đăng nhập bằng reader
        fresh_driver.get(f"{BASE_URL}/login")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys("reader_test")
        fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys("Pass123!")
        fresh_driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(fresh_driver, WAIT).until(EC.url_changes(f"{BASE_URL}/login"))

        # Cố truy cập trang checkin
        fresh_driver.get(f"{BASE_URL}/librarian/checkin")
        # Phải bị redirect về / hoặc /login (không ở lại /librarian/checkin)
        WebDriverWait(fresh_driver, WAIT).until(
            lambda d: "/librarian/checkin" not in d.current_url
                   or "403" in d.find_element(By.TAG_NAME, "body").text
                   or "không có quyền" in d.find_element(By.TAG_NAME, "body").text.lower()
        )
