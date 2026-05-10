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
