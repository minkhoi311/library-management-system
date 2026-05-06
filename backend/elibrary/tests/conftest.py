import pytest
from rest_framework.test import APIClient

from django.utils import timezone
from datetime import timedelta
# Thay 'elibrary' bằng tên folder chứa file models.py của bạn
from elibrary.models import User, Category, Publisher, Book, Author
from django.contrib.auth import get_user_model
from elibrary.models import Book, Category, Publisher, BorrowRecord, BorrowRule, Reservation
from django.utils import timezone
from datetime import timedelta

User = get_user_model()


# ─────────────────────────────────────────────
# HTTP CLIENT
# ─────────────────────────────────────────────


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

# ─────────────────────────────────────────────
# USERS
# ─────────────────────────────────────────────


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

        username='reader',
        email='reader@test.com',
        password='Pass123!',
        role='READER',
        is_active=True,
    )


@pytest.fixture
def reader_b(db):
    return User.objects.create_user(
        username='reader_b',
        email='reader_b@test.com',
        password='Pass123!',
        role='READER',
        is_active=True,
    )


@pytest.fixture
def librarian(db):
    return User.objects.create_user(
        username='librarian',
        email='librarian@test.com',
        password='Pass123!',
        role='LIBRARIAN',
        is_active=True,
    )


@pytest.fixture
def admin_user(db):
    return User.objects.create_user(
        username='admin',
        email='admin@test.com',
        password='Pass123!',
        role='ADMIN',
        is_active=True,
    )


# ─────────────────────────────────────────────
# CATALOG
# ─────────────────────────────────────────────

@pytest.fixture
def category(db):
    return Category.objects.create(name="Fiction")


@pytest.fixture
def publisher(db):
    return Publisher.objects.create(name="NXB Trẻ")


@pytest.fixture
def available_book(db, category, publisher):
    return Book.objects.create(
        title="Sách Còn Hàng",
        category=category,
        publisher=publisher,
        avail_quantity=5,
        total_quantity=10,
    )


@pytest.fixture
def out_of_stock_book(db, category, publisher):
    return Book.objects.create(
        title="Sách Hết Kho",
        category=category,
        publisher=publisher,
        avail_quantity=0,
        total_quantity=10,
    )


# ─────────────────────────────────────────────
# BORROW RECORDS
# ─────────────────────────────────────────────

@pytest.fixture
def borrow_rule(db):
    rule, _ = BorrowRule.objects.get_or_create(
        pk=1,
        defaults={
            'max_borrow_days': 14,
            'fine_per_day': 5000,
            'max_renew_times': 1,
            'max_renew_days': 7,
        },
    )
    return rule


@pytest.fixture
def active_borrow_record(db, reader, librarian, available_book, borrow_rule):
    return BorrowRecord.objects.create(
        reader=reader,
        librarian=librarian,
        book=available_book,
        borrow_date=timezone.now(),
        due_date=timezone.now() + timedelta(days=14),
        status='BORROWED',
    )


@pytest.fixture
def overdue_borrow_record(db, reader, librarian, available_book, borrow_rule):
    return BorrowRecord.objects.create(
        reader=reader,
        librarian=librarian,
        book=available_book,
        borrow_date=timezone.now() - timedelta(days=20),
        due_date=timezone.now() - timedelta(days=6),
        status='OVERDUE',
    )


# ─────────────────────────────────────────────
# RESERVATIONS
# ─────────────────────────────────────────────

@pytest.fixture
def pending_reservation(db, reader, out_of_stock_book):
    return Reservation.objects.create(
        reader=reader,
        book=out_of_stock_book,
        status='PENDING',
    )

#cloudinary
@pytest.fixture
def test_cloudinary(monkeypatch):
    def fake_upload(file):
        return {'secure_url': 'http://fake-image.png'}

    monkeypatch.setattr('cloudinary.uploader.upload', fake_upload)

