import pytest
from rest_framework.test import APIClient
from django.contrib.auth import get_user_model
from elibrary.models import Reservation, Book, Category, Publisher

User = get_user_model()

@pytest.fixture
def api_client():
    return APIClient()

@pytest.fixture
def reader(db):
    return User.objects.create_user(
        username='reader',
        password='123',
        role='READER'
    )

@pytest.fixture
def book(db):
    category = Category.objects.create(name="Test Category")
    publisher = Publisher.objects.create(name="Test Publisher")
    return Book.objects.create(
        title="Test Book",
        category=category,
        publisher=publisher,
        avail_quantity=10
    )

# =========================================
# API-Resv-01: Hủy reservation sai trạng thái
# =========================================
@pytest.mark.django_db
def test_api_resv_01_cancel_invalid_status_returns_400(api_client, reader, book):
    # Tạo đơn đã hoàn thành (không được phép hủy)
    reservation = Reservation.objects.create(
        reader=reader,
        book=book,
        status='FULFILLED'
    )

    api_client.force_authenticate(user=reader)

    # Thực hiện gọi API DELETE
    response = api_client.delete(f'/reservations/{reservation.pk}/')

    # KIỂM TRA: Phải trả về 400 và đúng câu báo lỗi
    assert response.status_code == 400
    # Dùng .decode('utf-8') nếu response.data bị lỗi font tiếng Việt
    assert "Chỉ có thể hủy đơn đang chờ xử lý" in str(response.content.decode('utf-8'))

# =========================================
# Test trường hợp gửi dữ liệu rỗng
# =========================================
@pytest.mark.django_db # ĐỪNG QUÊN MARK NÀY nếu hàm có đụng tới DB hoặc API
def test_reservation_invalid(api_client):
    # --- THÊM PHẦN NÀY ---
    from django.contrib.auth import get_user_model
    User = get_user_model()
    # Tạo một user ảo để đăng nhập
    user = User.objects.create_user(username='testuser', password='123', role='READER')
    api_client.force_authenticate(user=user)
    # ---------------------

    # Bây giờ mới gọi POST
    response = api_client.post("/reservations/", data={})
    
    assert response.status_code == 400