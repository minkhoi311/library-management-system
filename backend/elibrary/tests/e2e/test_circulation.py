import pytest
import time
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC


BASE_URL = "http://localhost:5173"
WAIT = 25

LIBRARIAN = {"username": "thuthu01", "password": "123456"}
READER = {"username": "docgia_1", "password": "123456"}


def login(driver, username, password):
    driver.get(f"{BASE_URL}/login")
    wait = WebDriverWait(driver, WAIT)
    user_input = wait.until(EC.visibility_of_element_located((By.ID, "formUsername")))
    pass_input = driver.find_element(By.ID, "formPassword")
    user_input.clear()
    user_input.send_keys(username)
    pass_input.clear()
    pass_input.send_keys(password)
    btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    driver.execute_script("arguments[0].click();", btn)
    wait.until(EC.url_changes(f"{BASE_URL}/login"))
    time.sleep(1)


class TestOnlineBorrowApproval:
    # CASE 1: KIỂM TRA RENDER TRANG DUYỆT (PASSED)
    def test_online_borrow_page_renders(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/check-out")
        WebDriverWait(fresh_driver, WAIT).until(EC.presence_of_element_located((By.TAG_NAME, "table")))
        assert "DUYỆT" in fresh_driver.page_source.upper()

    # CASE 2: DUYỆT ĐƠN HÀNG ĐẦU TIÊN (SỬA LỖI TIMEOUT ALERT)
    def test_approve_first_request(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/check-out")
        wait = WebDriverWait(fresh_driver, WAIT)
        wait.until(EC.visibility_of_element_located((By.TAG_NAME, "table")))
        time.sleep(2)

        try:
            xpath_btn = "//tbody/tr[1]//button[contains(text(),'Duyệt')]"
            approve_btn = wait.until(EC.element_to_be_clickable((By.XPATH, xpath_btn)))
            fresh_driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", approve_btn)
            time.sleep(1)
            # Click vật lý để kích hoạt window.confirm
            approve_btn.click()

            # Chờ Alert hiện lên thực sự
            wait.until(EC.alert_is_present())
            fresh_driver.switch_to.alert.accept()

            wait.until(EC.visibility_of_element_located((By.CLASS_NAME, "alert-success")))
            assert "thành công" in fresh_driver.page_source.lower()
        except Exception:
            if "Chưa có đơn" in fresh_driver.page_source:
                pytest.skip("Database hết đơn UNBORROW.")
            else:
                raise


class TestCheckin:
    # CASE 3: KIỂM TRA RENDER TRANG TRẢ SÁCH (PASSED)
    def test_checkin_page_renders(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/check-in")
        WebDriverWait(fresh_driver, WAIT).until(
            EC.presence_of_element_located((By.XPATH, "//h2[contains(text(),'Thu Hồi')]")))
        assert "THU HỒI" in fresh_driver.page_source.upper()

    # CASE 4: TEST TRẢ SÁCH VÀ PHẠT
    def test_checkin_logic_with_fine(self, fresh_driver):
        login(fresh_driver, LIBRARIAN["username"], LIBRARIAN["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/check-in")
        wait = WebDriverWait(fresh_driver, WAIT)

        id_input = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "input[type='number']")))
        id_input.click()
        # Ép React nhận value = 2 (ID #2 trong librarydb.sql đang OVERDUE)
        fresh_driver.execute_script(
            "arguments[0].value = '2'; arguments[0].dispatchEvent(new Event('input', { bubbles: true }));", id_input)
        time.sleep(0.5)

        search_btn = wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(text(),'TÌM')]")))
        fresh_driver.execute_script("arguments[0].click();", search_btn)

        try:
            # Đợi vùng thông tin hiện ra (Xác nhận detail không null)
            wait.until(EC.visibility_of_element_located((By.CLASS_NAME, "list-group-item")))

            select_el = wait.until(EC.presence_of_element_located((By.TAG_NAME, "select")))
            Select(select_el).select_by_value("DAMAGED")

            # Đợi tiền phạt nhảy số (Check khác '0')
            wait.until(
                lambda d: fresh_driver.find_element(By.CSS_SELECTOR, "input.text-danger").get_attribute("value") != "0")

            confirm_btn = fresh_driver.find_element(By.XPATH, "//button[contains(text(),'XÁC NHẬN')]")
            fresh_driver.execute_script("arguments[0].click();", confirm_btn)

            wait.until(EC.visibility_of_element_located((By.CLASS_NAME, "alert-success")))
            assert "THÀNH CÔNG" in fresh_driver.page_source.upper()
        except Exception:
            if "hoàn trả" in fresh_driver.page_source or "không tìm thấy" in fresh_driver.page_source:
                pytest.skip("ID #2 đã trả hoặc không tồn tại.")
            else:
                raise

    # CASE 5: PHÂN QUYỀN READER (PASSED)
    def test_reader_cannot_access_checkin(self, fresh_driver):
        login(fresh_driver, READER["username"], READER["password"])
        fresh_driver.get(f"{BASE_URL}/librarian/check-in")
        time.sleep(2)
        # Reader không thấy ô nhập ID của Thủ thư
        inputs = fresh_driver.find_elements(By.CSS_SELECTOR, "input[type='number']")
        assert len(inputs) == 0