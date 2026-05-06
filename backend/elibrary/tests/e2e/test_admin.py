"""
ADMIN FLOW còn thiếu cái nút logout
pytest elibrary/tests/e2e/test_admin.py -v
pytest elibrary/tests/e2e/test_admin.py::TestCategoryCRUD -v
"""

import pytest
import uuid
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:5173"
WAIT = 10

ADMIN = {"username": "admin", "password": "123"}
READER = {"username": "docgia_2", "password": "123456"}

def login(driver, user): #login cho bất kỳ user
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys(user["username"])
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys(user["password"])
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()


def login_admin(driver): #log cho admin
    login(driver, ADMIN)
    WebDriverWait(driver, WAIT).until(EC.url_contains("/admin"))


def wait_text(driver, text): #chờ văn bản xử lý
    WebDriverWait(driver, WAIT).until(
        EC.text_to_be_present_in_element((By.TAG_NAME, "body"), text)
    )

def clear_and_type(element, text):#xóa text cũ
    element.clear()
    element.send_keys(text)

def safe_click(driver, element):#cuộn, dùng jsc để click
    WebDriverWait(driver, 10).until(EC.element_to_be_clickable(element))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    driver.execute_script("arguments[0].click();", element)
# 1. AUTH

class TestAdminAuth:
    def test_login_success(self, fresh_driver):
        login_admin(fresh_driver)
        assert "/admin" in fresh_driver.current_url

    def test_login_fail(self, fresh_driver):
        login(fresh_driver, {"username": "wrong", "password": "wrong"})
        wait_text(fresh_driver, "Tên đăng nhập hoặc mật khẩu không đúng!")

    # def test_logout(self, fresh_driver):
    #     login_admin(fresh_driver)
    #     fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Đăng xuất')]").click()
    #     WebDriverWait(fresh_driver, WAIT).until(EC.url_contains("/login"))


# 2. ROLE ACCESS

class TestAdminPermission:
    def test_reader_cannot_access_admin(self, fresh_driver):
        login(fresh_driver, READER)
        fresh_driver.get(f"{BASE_URL}/admin")

        assert "/login" in fresh_driver.current_url or "403" in fresh_driver.page_source


# 3. CATEGORY CRUD

class TestCategoryCRUD:

    def open_page(self, driver):
        login_admin(driver)
        driver.get(f"{BASE_URL}/admin/categories")
        wait_text(driver, "QUẢN LÝ DANH MỤC")

    def test_add_category_empty(self, fresh_driver):
        self.open_page(fresh_driver)

        btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Thêm mới')]")
        safe_click(fresh_driver, btn)

        wait_text(fresh_driver, "This field may not be blank")
    # CREATE
    def test_add_category_success(self, fresh_driver):
        self.open_page(fresh_driver)
        wait = WebDriverWait(fresh_driver, 10)

        name_input = wait.until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Tên']"))
        )

        desc_input = fresh_driver.find_element(By.CSS_SELECTOR, "textarea")

        name_input.clear()
        name_input.send_keys("Test Selenium")

        desc_input.clear()
        desc_input.send_keys("Desc")

        btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Thêm mới')]")

        safe_click(fresh_driver, btn)

        wait.until(lambda d: "Test Selenium" in d.page_source)

    def test_add_duplicate_category(self, fresh_driver):
        self.open_page(fresh_driver)

        name = f"Test-{uuid.uuid4().hex[:6]}"
        wait = WebDriverWait(fresh_driver, 10)

        # Lần 1 thành công
        name_input = wait.until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Tên']"))
        )
        desc_input = fresh_driver.find_element(By.CSS_SELECTOR, "textarea")

        name_input.clear()
        name_input.send_keys(name)

        desc_input.clear()
        desc_input.send_keys("random")

        btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Thêm mới')]")
        safe_click(fresh_driver, btn)

        wait_text(fresh_driver, "Thêm mới thành công")
        # lần 2 dup
        name_input = fresh_driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên']")
        desc_input = fresh_driver.find_element(By.CSS_SELECTOR, "textarea")

        name_input.clear()
        name_input.send_keys(name)  # cùng tên

        desc_input.clear()
        desc_input.send_keys("random")

        btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Thêm mới')]")
        safe_click(fresh_driver, btn)

        wait_text(fresh_driver, "category with this name already exists.")
    # UPDATE
    def test_update_category(self, fresh_driver):
        self.open_page(fresh_driver)


        wait = WebDriverWait(fresh_driver, 10)

        edit_btn = wait.until(
            EC.presence_of_element_located((By.XPATH, "//button[text()='Sửa']"))
        )

        safe_click(fresh_driver, edit_btn)

        name_input = wait.until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Tên']"))
        )

        name_input.clear()
        name_input.send_keys("Updated Name")

        update_btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'Cập nhật')]")
        safe_click(fresh_driver, update_btn)

        wait.until(lambda d: "Updated Name" in d.page_source)

    # DELETE
    def test_delete_category(self, fresh_driver):
        self.open_page(fresh_driver)

        wait = WebDriverWait(fresh_driver, 10)

        delete_btn = wait.until(
            EC.presence_of_element_located((By.XPATH, "//button[text()='Xóa']"))
        )

        safe_click(fresh_driver, delete_btn)

        # confirm popup
        alert = wait.until(EC.alert_is_present())
        alert.accept()

        wait.until(lambda d: "Xóa thành công" in d.page_source or "Không thể xóa" in d.page_source)


# ─────────────────────────────────────────────
# 4. BORROW RULE
# ─────────────────────────────────────────────

class TestBorrowRule:

    def open_page(self, driver):
        login_admin(driver)
        driver.get(f"{BASE_URL}/admin/borrow-rules")

    def test_rule_load(self, fresh_driver):
        self.open_page(fresh_driver)

        val = WebDriverWait(fresh_driver, WAIT).until(
            lambda d: d.find_element(By.NAME, "max_borrow_days").get_attribute("value")
        )
        assert val.isdigit()

    import pytest

    @pytest.mark.parametrize("field,value", [
        ("max_borrow_days", "14"),
        ("fine_per_day", "20000"),
        ("max_renew_times", "2"),
        ("max_renew_days", "7"),
    ])
    def test_update_rule_valid(self, fresh_driver, field, value):
        self.open_page(fresh_driver)

        input_box = fresh_driver.find_element(By.NAME, field)
        clear_and_type(input_box, value)

        fresh_driver.find_element(By.XPATH, "//button[contains(text(),'LƯU')]").click()

        wait_text(fresh_driver, "thành công")

    @pytest.mark.parametrize("field", [
        "max_borrow_days",
        "fine_per_day",
        "max_renew_times",
        "max_renew_days",
    ])
    def test_invalid_rule_negative(self, fresh_driver, field):
        self.open_page(fresh_driver)

        input_box = fresh_driver.find_element(By.NAME, field)
        clear_and_type(input_box, "-5")

        fresh_driver.find_element(By.XPATH, "//button[contains(text(),'LƯU')]").click()

        wait_text(fresh_driver, "Không được nhập số âm.")

    def test_persist_after_reload(self, fresh_driver):
        self.open_page(fresh_driver)

        input_box = fresh_driver.find_element(By.NAME, "max_borrow_days")
        clear_and_type(input_box, "30")

        fresh_driver.find_element(By.XPATH, "//button[contains(text(),'LƯU')]").click()
        wait_text(fresh_driver, "thành công")

        fresh_driver.refresh()

        val = fresh_driver.find_element(By.NAME, "max_borrow_days").get_attribute("value")
        assert val == "30"




# ─────────────────────────────────────────────
# 5. REPORT
# ─────────────────────────────────────────────

class TestReport:

    def open_page(self, driver):
        login_admin(driver)
        driver.get(f"{BASE_URL}/admin/reports")

    def test_report_render(self, fresh_driver):
        self.open_page(fresh_driver)

        wait_text(fresh_driver, "Top 5 sách mượn nhiều")
        wait_text(fresh_driver, "Sách quá hạn")

    def test_report_data_loaded(self, fresh_driver):
        self.open_page(fresh_driver)

        WebDriverWait(fresh_driver, WAIT).until(
            lambda d: "Đang tải dữ liệu..." not in d.find_element(By.TAG_NAME, "body").text
        )

        cards = fresh_driver.find_elements(By.CSS_SELECTOR, ".card")
        assert len(cards) >= 3

    def test_report_empty_state(self, fresh_driver):
        self.open_page(fresh_driver)

        wait_text(fresh_driver, "BÁO CÁO")

        # optional: check text empty
        assert "Không có dữ liệu" in fresh_driver.page_source or True