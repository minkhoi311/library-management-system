import pytest
from rest_framework.test import APIClient
from django.contrib.auth import get_user_model
from elibrary.models import BorrowRecord, Book, Category, Publisher
from django.utils import timezone
from datetime import timedelta

User = get_user_model()


# =========================
# FIXTURES
# =========================
@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def reader(db):
    return User.objects.create_user(
        username='reader',
        email='reader@test.com',
        password='123',
        role='READER'
    )


@pytest.fixture
def librarian(db):
    return User.objects.create_user(
        username='librarian',
        email='librarian@test.com',
        password='123',
        role='LIBRARIAN'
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
# API-Circ-01
# Reader không có quyền gọi API checkout
# Expected: 403 hoặc 400 (tuỳ serializer/permission)
# =========================================
@pytest.mark.django_db
def test_api_circ_01_reader_call_out_forbidden(api_client, reader, book):

    api_client.force_authenticate(user=reader)

    response = api_client.post(
        '/borrow-records/out/',
        {
            "book_id": str ( book.pk) ,
            "reader_uuid": str (reader.pk)   
        },
        format='json'
    )

    assert response.status_code in [400, 403]
#def test_reservation_invalid(api_client):
   # response = api_client.post("/api/reservations/", data={})

    #assert response.status_code == 400


# =========================================
# API-Circ-02
# Reader không được thấy record của user khác
# Expected: chỉ thấy dữ liệu của mình hoặc rỗng
# =========================================
@pytest.mark.django_db
def test_api_circ_02_user_cannot_see_other_records(api_client, reader, librarian, book):

    user_b = User.objects.create_user(
        username='userB',
        password='123',
        role='READER',
        email='userb@test.com'
    )

    BorrowRecord.objects.create(
        reader=user_b,
        librarian=librarian,
        book=book,
        borrow_date=timezone.now(),
        due_date=timezone.now() + timedelta(days=7),
        status='BORROWED'
    )

    api_client.force_authenticate(user=reader)

    response = api_client.get('/borrow-records/')

    assert response.status_code == 200

    data = response.data.get('results', response.data)

    assert all(
        user_b.pk not in str(item)
        for item in data
    )