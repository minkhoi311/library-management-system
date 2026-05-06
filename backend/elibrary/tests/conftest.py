import pytest
from rest_framework.test import APIClient
from django.utils import timezone
from datetime import timedelta
from django.contrib.auth import get_user_model
from elibrary.models import Category, Publisher, Book, Author, BorrowRecord, BorrowRule, Reservation

User = get_user_model()

# ─────────────────────────────────────────────
# HTTP CLIENT
# ─────────────────────────────────────────────

@pytest.fixture
def api_client():
    return APIClient()

# ─────────────────────────────────────────────
# USERS
# ─────────────────────────────────────────────

@pytest.fixture
def admin_user(db):
    return User.objects.create_superuser(
        username='admin', 
        password='password123', 
        email='admin@test.com',
        role='ADMIN'
    )

@pytest.fixture
def reader(db):
    return User.objects.create_user(
        username='reader_test', 
        password='password123',
        email='reader@test.com',
        role='READER'
    )

@pytest.fixture
def reader_b(db):
    return User.objects.create_user(
        username='reader_b', 
        password='password123',
        email='reader_b@test.com',
        role='READER'
    )

@pytest.fixture
def librarian(db):
    return User.objects.create_user(
        username='librarian_test', 
        password='password123',
        email='librarian@test.com',
        role='LIBRARIAN'
    )

# ─────────────────────────────────────────────
# CATALOG
# ─────────────────────────────────────────────

@pytest.fixture
def category(db):
    return Category.objects.create(name="Khoa học", description="Sách khoa học")

@pytest.fixture
def publisher(db):
    return Publisher.objects.create(name="NXB Trẻ", address="TP.HCM")

@pytest.fixture
def available_book(db, category, publisher):
    return Book.objects.create(
        title="Sách còn hàng",
        isbn="123456789",
        published_year=2024,
        total_quantity=10,
        avail_quantity=5,
        category=category,
        publisher=publisher
    )

@pytest.fixture
def out_of_stock_book(db, category, publisher):
    return Book.objects.create(
        title="Sách hết hàng",
        isbn="999888777",
        avail_quantity=0, 
        total_quantity=5,
        category=category,
        publisher=publisher
    )

# ─────────────────────────────────────────────
# BORROW RECORDS & RULES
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
        status='PENDING'
    )

# ─────────────────────────────────────────────
# OTHERS
# ─────────────────────────────────────────────

@pytest.fixture
def test_cloudinary(monkeypatch):
    def fake_upload(file):
        return {'secure_url': 'http://fake-image.png'}
    monkeypatch.setattr('cloudinary.uploader.upload', fake_upload)