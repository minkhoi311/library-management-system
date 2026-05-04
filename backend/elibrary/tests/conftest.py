import pytest
from rest_framework.test import APIClient
from django.utils import timezone
from datetime import timedelta
# Thay 'elibrary' bằng tên folder chứa file models.py của bạn
from elibrary.models import User, Category, Publisher, Book, Author

@pytest.fixture
def api_client():
    return APIClient()

@pytest.fixture
def admin_user(db):
    return User.objects.create_superuser(
        username='admin', 
        password='password123', 
        email='admin@test.com',
        role=User.Role.ADMIN
    )

@pytest.fixture
def reader(db):
    return User.objects.create_user(
        username='reader_test', 
        password='password123',
        email='reader@test.com',
        role=User.Role.READER
    )

@pytest.fixture
def category(db):
    return Category.objects.create(name="Khoa học", description="Sách khoa học")

@pytest.fixture
def publisher(db):
    return Publisher.objects.create(name="NXB Trẻ", address="TP.HCM")

@pytest.fixture
def available_book(db, category, publisher):
    book = Book.objects.create(
        title="Sách còn hàng",
        isbn="123456789",
        published_year=2024,
        total_quantity=10,
        avail_quantity=5,
        category=category,
        publisher=publisher
    )
    return book
@pytest.fixture
def librarian(db):
    from elibrary.models import User
    return User.objects.create_user(
        username='librarian_test', 
        password='password123',
        role='LIBRARIAN' # Khớp với choices trong model của bạn
    )

@pytest.fixture
def reader_b(db):
    from elibrary.models import User
    return User.objects.create_user(
        username='reader_b', 
        password='password123',
        role='READER'
    )

@pytest.fixture
def out_of_stock_book(db, category, publisher):
    from elibrary.models import Book
    return Book.objects.create(
        title="Sách hết hàng",
        isbn="999888777",
        avail_quantity=0, # Quan trọng: phải bằng 0 để thỏa mãn logic RES-02
        total_quantity=5,
        category=category,
        publisher=publisher
    )

@pytest.fixture
def pending_reservation(db, reader, out_of_stock_book):
    from elibrary.models import Reservation
    return Reservation.objects.create(
        reader=reader,
        book=out_of_stock_book,
        status='PENDING'
    )