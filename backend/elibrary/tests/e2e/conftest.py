import os
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options


CHROMEDRIVER_PATH = os.environ.get(
    "CHROMEDRIVER_PATH",
    None
)


def make_driver(headless=False):
    opts = Options()
    if headless:
        opts.add_argument("--headless=new")
    opts.add_argument("--no-sandbox")
    opts.add_argument("--disable-dev-shm-usage")
    opts.add_argument("--window-size=1366,768")
    opts.add_argument("--lang=vi-VN")
    # --- THÊM CÁC DÒNG NÀY ĐỂ CHẠY ỔN ĐỊNH HƠN ---
    opts.add_argument("--disable-gpu")  # Vô hiệu hóa GPU (giảm lỗi render)
    opts.add_argument("--ignore-certificate-errors") # Bỏ qua lỗi SSL nếu có
    # --------------------------------------------
    opts.add_experimental_option(
        "prefs",
        {"profile.default_content_setting_values.notifications": 2}
    )

    service = Service(executable_path=CHROMEDRIVER_PATH) if CHROMEDRIVER_PATH else Service()
    driver = webdriver.Chrome(service=service, options=opts)
    driver.implicitly_wait(5)
    driver.set_page_load_timeout(30)
    return driver


@pytest.fixture(scope="function")
def fresh_driver():
    d = make_driver(headless=False)
    yield d
    d.quit()