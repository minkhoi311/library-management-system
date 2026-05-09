import os
import pytest
import django
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from django.utils import timezone
from datetime import timedelta
from backend.elibrary.tests.conftest import available_book

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'elibraryapi.settings')
django.setup()

from elibrary.models import BorrowRecord, Book, User, BorrowRule, Reservation
CHROMEDRIVER_PATH = os.environ.get("CHROMEDRIVER_PATH", None)


def make_driver(headless=False):
    opts = Options()
    if headless:
        opts.add_argument("--headless=new")
    opts.add_argument("--no-sandbox")
    opts.add_argument("--disable-dev-shm-usage")
    opts.add_argument("--window-size=1366,768")
    opts.add_argument("--lang=vi-VN")
    # Tắt thông báo và các popup không cần thiết
    opts.add_experimental_option("prefs", {
        "profile.default_content_setting_values.notifications": 2,
        "credentials_enable_service": False,  # Tắt dịch vụ lưu mật khẩu
        "profile.password_manager_enabled": False,  # Tắt trình quản lý mật khẩu
        "password_manager_leak_detection": False,
        "safebrowsing.enabled": True  # Giữ an toàn nhưng không làm phiền
    })

    # Loại bỏ thanh thông báo "Chrome is being controlled by automated test software"
    opts.add_argument("--disable-save-password-bubble")
    opts.add_argument("--disable-password-manager")
    opts.add_argument("--disable-features=AutofillServerCommunication,PasswordManagerUI")

    opts.add_experimental_option("excludeSwitches", ["enable-automation"])
    opts.add_experimental_option("useAutomationExtension", False)
    opts.add_argument("--disable-features=SafeBrowsing")
    service = Service(executable_path=CHROMEDRIVER_PATH) if CHROMEDRIVER_PATH else Service()
    driver = webdriver.Chrome(service=service, options=opts)


    driver.implicitly_wait(5)
    return driver




# --- Fixtures ---

@pytest.fixture(scope="function")
def fresh_driver():
    d = make_driver(headless=False)
    yield d
    d.quit()


@pytest.fixture
def mock_pending_order(db):  # Fixture 'db' cho phép ghi vào database test
    rule = BorrowRule.objects.first()
    max_days = rule.max_borrow_days if rule else 14
    now = timezone.now()
    try:
        # 1. Tạo hoặc lấy một Độc giả giả lập
        reader, _ = User.objects.get_or_create(
            username="reader_test",
            defaults={"password": "123"}
        )

        # 2. Tạo hoặc lấy một cuốn Sách giả lập (Quan trọng để không bị Skip)
        book, _ = Book.objects.get_or_create(
            title="Clean Code - Test Edition",
            defaults={
                "isbn": "978-0132350884",
                "avail_quantity" :1
            }
        )

        # 3. Tạo đơn mượn giả lập với trạng thái phù hợp giao diện
        record = BorrowRecord.objects.create(
            reader=reader,
            book=book,
            borrow_date=now,
            due_date=now + timedelta(days=max_days),
            status='UNBORROW'
        )

        print(f"--- Đã tạo đơn mượn giả ID: {record.record_id} ---")
        yield record

        # 4. Dọn dẹp sau khi test xong
        record.delete()
    except Exception as e:
        pytest.fail(f"Lỗi khi thiết lập dữ liệu giả: {e}")

@pytest.fixture
def mock_pending_reservation(db, reader, available_book):
    """
    Tạo một đơn đặt trước giả lập với trạng thái PENDING
    để dùng trong test ReservationPage.
    """
    reservation = Reservation.objects.create(
        reader=reader,
        book=available_book,
        status="PENDING"
    )
    return reservation