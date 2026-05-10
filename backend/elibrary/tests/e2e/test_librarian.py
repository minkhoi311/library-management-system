"""
test_librarian_flows.py – Luồng Thủ thư: Checkout, Checkin, Duyệt đặt trước.
Chạy: pytest elibrary/e2e/test_librarian_flows.py -v
"""

import pytest, time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.common.keys import Keys

from backend.elibrary.tests.e2e.conftest import fresh_driver

BASE_URL = "http://localhost:5173"
WAIT = 10

LIBRARIAN = {"username": "thuthu01", "password": "123456"}
READER = {"username": "docgia_1", "password": "123456"}
def login(driver, user):
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Tên đăng nhập']").send_keys(user["username"])
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Mật khẩu']").send_keys(user["password"])
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    time.sleep(2)
    driver.switch_to.active_element.send_keys(Keys.ENTER)

def login_librarian(driver):
    login(driver, LIBRARIAN)
    # Librarian redirect về /librarian
    WebDriverWait(driver, WAIT).until(EC.url_contains("/librarian"))

def wait_text(driver, text, timeout=WAIT):
    WebDriverWait(driver, timeout).until(
        EC.text_to_be_present_in_element((By.TAG_NAME, "body"), text)
    )

def clear_and_type(element, text):
    element.click()              # focus vào input
    element.clear()              # xoá nội dung cũ
    element.send_keys(text)      # nhập nội dung mới
    print("DEBUG value:", element.get_attribute("value"))


def safe_click(driver, element):
    WebDriverWait(driver, 10).until(EC.element_to_be_clickable(element))
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    driver.execute_script("arguments[0].click();", element)



#LOGIN LOGOUT
class TestLibrarianAuth:
    def test_login_success(self, fresh_driver):
        login_librarian(fresh_driver)
        assert "/librarian" in fresh_driver.current_url

    def test_login_fail(self, fresh_driver):
        login(fresh_driver, {"username": "wrong", "password": "wrong"})
        wait_text(fresh_driver, "Tên đăng nhập hoặc mật khẩu không đúng!")

    def test_reader_cannot_access_checkin(self, fresh_driver):
        login(fresh_driver, READER)
        fresh_driver.get(f"{BASE_URL}/librarian/check-in")
        time.sleep(2)
        # Reader không thấy ô nhập ID của Thủ thư
        inputs = fresh_driver.find_elements(By.CSS_SELECTOR, "input[type='number']")
        assert len(inputs) == 0

# CHECKOUT (Cho mượn sách)
class TestCheckout:
    def open_page(self, driver):
        login_librarian(driver)
        driver.get(f"{BASE_URL}/librarian/check-out")

    def test_checkout_page_renders(self, fresh_driver):
        self.open_page(fresh_driver)
        wait_text(fresh_driver, "THỦ THƯ - DUYỆT ĐƠN MƯỢN ONLINE")
        wait_text(fresh_driver, "Mã Đơn")
        wait_text(fresh_driver, "Trạng thái")

    def test_no_crash_empty_or_data(self, fresh_driver):
        self.open_page(fresh_driver)
        time.sleep(2)
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        assert "Chờ giao sách" in body or "Chưa có đơn" in body

    # @pytest.mark.django_db(transaction=True)
    # def test_click_approve_and_deliver_button(self, fresh_driver, mock_pending_order):
    #     self.open_page(fresh_driver)
    #
    #     # Override confirm để luôn trả về true, không hiện popup
    #     fresh_driver.execute_script("window.confirm = () => true;")
    #
    #     target_row_xpath = f"//tr[contains(., '{mock_pending_order.pk}')]"
    #     approve_btn_xpath = f"{target_row_xpath}//button[contains(text(), 'Duyệt & Giao sách')]"
    #
    #     approve_btn = WebDriverWait(fresh_driver, 10).until(
    #         EC.element_to_be_clickable((By.XPATH, approve_btn_xpath))
    #     )
    #
    #     fresh_driver.execute_script("arguments[0].scrollIntoView(true);", approve_btn)
    #     fresh_driver.execute_script("arguments[0].click();", approve_btn)
    #
    #     # Chờ thông báo thành công xuất hiện trong UI
    #     success_alert = WebDriverWait(fresh_driver, 10).until(
    #         EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
    #     )
    #     assert "Duyệt đơn và giao sách thành công!" in success_alert.text



# CHECKIN (Nhận trả sách)
class TestCheckin:
    def open_page(self, driver):
        login_librarian(driver)
        driver.get(f"{BASE_URL}/librarian/check-in")

    def test_checkin_page_renders(self, fresh_driver):
        self.open_page(fresh_driver)
        wait_text(fresh_driver, "THU HỒI & NHẬP KHO SÁCH")

    def test_form_elements_present(self, fresh_driver):
        self.open_page(fresh_driver)
        assert fresh_driver.find_element(By.CSS_SELECTOR, "input[type='number']")
        assert fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']")

    # [CIN-03] Nhập ID không tồn tại → hiện lỗi
    def test_invalid_id_shows_error(self, fresh_driver):
        self.open_page(fresh_driver)
        inp = WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='number']"))
        )
        inp.send_keys("999999")
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()
        wait_text(fresh_driver, "Không tìm thấy")

    # [CIN-04] Ô nhập rỗng → bấm TÌM không crash
    def test_empty_input_no_crash(self, fresh_driver):
        self.open_page(fresh_driver)
        fresh_driver.find_element(By.XPATH, "//button[text()='TÌM']").click()
        time.sleep(1)
        assert fresh_driver.find_element(By.TAG_NAME, "body")  # trang vẫn tồn tại


# Reservation
class TestReservation:
    def open_page(self, driver):
        login_librarian(driver)
        driver.get(f"{BASE_URL}/librarian/reservations")

    def test_reservation_page_renders(self, fresh_driver):
        self.open_page(fresh_driver)
        wait_text(fresh_driver, "THỦ THƯ - QUẢN LÝ ĐẶT TRƯỚC")
        wait_text(fresh_driver, "ID")
        wait_text(fresh_driver, "Trạng thái")

        # [RESV-03] Có dữ liệu hoặc thông báo rỗng (không crash)
    def test_no_crash_empty_or_data(self, fresh_driver):
        self.open_page(fresh_driver)
        time.sleep(2)
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        assert "Chờ xử lý" in body or "Đã duyệt" in body or "Không có đơn" in body

        # [RESV-04] Đơn PENDING có nút Duyệt và Từ chối
    def test_pending_has_buttons(self, fresh_driver):
        self.open_page(fresh_driver)
        time.sleep(2)
        body = fresh_driver.find_element(By.TAG_NAME, "body").text
        if "Chờ xử lý" in body:
            assert fresh_driver.find_element(By.XPATH, "//button[text()='Duyệt']")
            assert fresh_driver.find_element(By.XPATH, "//button[text()='Từ chối']")

    # @pytest.mark.django_db(transaction=True)
    # def test_click_approve_button(self, fresh_driver, mock_pending_reservation):
    #     self.open_page(fresh_driver)
    #
    #     # Override confirm để luôn trả về true
    #     fresh_driver.execute_script("window.confirm = () => true;")
    #
    #     target_row_xpath = f"//tr[contains(., '{mock_pending_reservation.pk}')]"
    #     approve_btn_xpath = f"{target_row_xpath}//button[contains(text(), 'Duyệt')]"
    #
    #     approve_btn = WebDriverWait(fresh_driver, WAIT).until(
    #         EC.element_to_be_clickable((By.XPATH, approve_btn_xpath))
    #     )
    #     fresh_driver.execute_script("arguments[0].scrollIntoView(true);", approve_btn)
    #     fresh_driver.execute_script("arguments[0].click();", approve_btn)
    #
    #     success_alert = WebDriverWait(fresh_driver, WAIT).until(
    #         EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
    #     )
    #     assert "Xử lý đơn thành công!" in success_alert.text

    # @pytest.mark.django_db(transaction=True)
    # def test_click_delete_button(self, fresh_driver, mock_pending_reservation):
    #     self.open_page(fresh_driver)
    #
    #     fresh_driver.save_screenshot("debug_reservation.png")
    #     print(fresh_driver.page_source)
    #
    #     fresh_driver.execute_script("window.confirm = () => true;")
    #
    #     delete_btn = WebDriverWait(fresh_driver, WAIT).until(
    #         EC.element_to_be_clickable((By.XPATH, "//button[contains(text(),'Từ chối')]"))
    #     )
    #
    #
    #     fresh_driver.execute_script("arguments[0].scrollIntoView(true);", delete_btn)
    #     fresh_driver.execute_script("arguments[0].click();", delete_btn)
    #
    #     success_alert = WebDriverWait(fresh_driver, WAIT).until(
    #         EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
    #     )
    #     assert "Hủy đơn thành công!" in success_alert.text