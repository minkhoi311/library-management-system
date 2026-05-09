"""
test_librarian_flows.py – Luồng Thủ thư: Checkout, Checkin, Duyệt đặt trước.
Chạy: pytest elibrary/e2e/test_librarian_flows.py -v
"""

import pytest, time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.keys import Keys
import time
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

    @pytest.mark.django_db(transaction=True)
    def test_click_approve_and_deliver_button(self, fresh_driver, mock_pending_order):
        self.open_page(fresh_driver)

        # Override confirm để luôn trả về true, không hiện popup
        fresh_driver.execute_script("window.confirm = () => true;")

        target_row_xpath = f"//tr[contains(., '{mock_pending_order.pk}')]"
        approve_btn_xpath = f"{target_row_xpath}//button[contains(text(), 'Duyệt & Giao sách')]"

        approve_btn = WebDriverWait(fresh_driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, approve_btn_xpath))
        )

        fresh_driver.execute_script("arguments[0].scrollIntoView(true);", approve_btn)
        fresh_driver.execute_script("arguments[0].click();", approve_btn)

        # Chờ thông báo thành công xuất hiện trong UI
        success_alert = WebDriverWait(fresh_driver, 10).until(
            EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
        )
        assert "Duyệt đơn và giao sách thành công!" in success_alert.text



# CHECKIN (Nhận trả sách)
class TestCheckin:
    def open_page(self, driver):
        login_librarian(driver)
        driver.get(f"{BASE_URL}/librarian/check-in")

    def test_checkin_page_renders(self, fresh_driver):
        self.open_page(fresh_driver)
        wait_text(fresh_driver, "THU HỒI & NHẬP KHO SÁCH")


    # @pytest.mark.django_db(transaction=True)
    # def test_full_checkin_flow_with_fine(self, fresh_driver, mock_pending_order):
    #     """Test quy trình trả sách đầy đủ cho một đơn hàng hợp lệ"""
    #     self.open_page(fresh_driver)
    #
    #     # 1. Tìm kiếm đơn mượn
    #     inp = WebDriverWait(fresh_driver, 10).until(
    #         EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='number']"))
    #     )
    #     clear_and_type(inp, str(mock_pending_order.pk))
    #
    #     btn_search = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'TÌM')]")
    #     safe_click(fresh_driver, btn_search)
    #
    #     # 2. Kiểm tra thông tin đối chiếu hiển thị đúng
    #     wait_text(fresh_driver, "Thông tin đối chiếu chi tiết")
    #     wait_text(fresh_driver, mock_pending_order.book.title)
    #
    #     # 3. Thay đổi tình trạng sách và kiểm tra tiền phạt nhảy số (Realtime)
    #     select_el = WebDriverWait(fresh_driver, 10).until(
    #         EC.presence_of_element_located((By.TAG_NAME, "select"))
    #     )
    #     fine_input = fresh_driver.find_element(By.CSS_SELECTOR, "input[disabled].text-danger")
    #
    #     # Chọn "Hư hỏng" (DAMAGED) - Theo code React sẽ cộng thêm 50.000đ
    #     Select(select_el).select_by_value("DAMAGED")
    #
    #     # Chờ tiền phạt cập nhật (ví dụ: '50.000')
    #     WebDriverWait(fresh_driver, 5).until(
    #         lambda d: "50.000" in fine_input.get_attribute("value")
    #     )
    #
    #     # 4. Xác nhận nhập kho
    #     btn_confirm = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'XÁC NHẬN NHẬP KHO')]")
    #     safe_click(fresh_driver, btn_confirm)
    #
    #     # 5. Kiểm tra biên lai thành công (Success Alert)
    #     success_msg = WebDriverWait(fresh_driver, 10).until(
    #         EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
    #     )
    #     assert "TRẢ SÁCH THÀNH CÔNG" in success_msg.text
    #     assert "Yêu cầu thu tiền phạt" in success_msg.text
    #
    # @pytest.mark.django_db(transaction=True)
    # def test_returned_record_shows_warning(self, fresh_driver, mock_pending_order):
    #     """Nếu phiếu đã trả rồi thì không cho trả nữa"""
    #     # Giả lập phiếu đã trả
    #     mock_pending_order.status = 'RETURNED'
    #     mock_pending_order.save()
    #
    #     self.open_page(fresh_driver)
    #
    #     inp = find(fresh_driver, "input[type='number']")
    #     clear_and_type(inp, str(mock_pending_order.pk))
    #     safe_click(fresh_driver, fresh_driver.find_element(By.XPATH, "//button[contains(text(),'TÌM')]"))
    #
    #     wait_text(fresh_driver, "Phiếu mượn này đã được hoàn trả trước đó")
    #     # Nút xác nhận không được hiển thị
    #     assert len(fresh_driver.find_elements(By.XPATH, "//button[contains(text(),'XÁC NHẬN NHẬP KHO')]")) == 0
class TestReservation:
    def open_page(self, driver):
        login_librarian(driver)
        driver.get(f"{BASE_URL}/librarian/reservations")

    def test_reservation_page_renders(self, fresh_driver):
        self.open_page(fresh_driver)
        wait_text(fresh_driver, "THỦ THƯ - QUẢN LÝ ĐẶT TRƯỚC")
        wait_text(fresh_driver, "ID")
        wait_text(fresh_driver, "Trạng thái")

    @pytest.mark.django_db(transaction=True)
    def test_click_approve_button(self, fresh_driver, mock_pending_reservation):
        self.open_page(fresh_driver)

        # Override confirm để luôn trả về true
        fresh_driver.execute_script("window.confirm = () => true;")

        target_row_xpath = f"//tr[contains(., '{mock_pending_reservation.pk}')]"
        approve_btn_xpath = f"{target_row_xpath}//button[contains(text(), 'Duyệt')]"

        approve_btn = WebDriverWait(fresh_driver, WAIT).until(
            EC.element_to_be_clickable((By.XPATH, approve_btn_xpath))
        )
        fresh_driver.execute_script("arguments[0].scrollIntoView(true);", approve_btn)
        fresh_driver.execute_script("arguments[0].click();", approve_btn)

        success_alert = WebDriverWait(fresh_driver, WAIT).until(
            EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
        )
        assert "Xử lý đơn thành công!" in success_alert.text

    @pytest.mark.django_db(transaction=True)
    def test_click_delete_button(self, fresh_driver, mock_pending_reservation):
        self.open_page(fresh_driver)

        fresh_driver.save_screenshot("debug_reservation.png")
        print(fresh_driver.page_source)

        fresh_driver.execute_script("window.confirm = () => true;")

        delete_btn = WebDriverWait(fresh_driver, WAIT).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(text(),'Từ chối')]"))
        )


        fresh_driver.execute_script("arguments[0].scrollIntoView(true);", delete_btn)
        fresh_driver.execute_script("arguments[0].click();", delete_btn)

        success_alert = WebDriverWait(fresh_driver, WAIT).until(
            EC.visibility_of_element_located((By.CLASS_NAME, "alert-success"))
        )
        assert "Hủy đơn thành công!" in success_alert.text