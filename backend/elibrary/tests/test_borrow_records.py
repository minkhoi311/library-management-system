import pytest
from rest_framework.test import APIClient
from django.contrib.auth import get_user_model
from elibrary.models import BorrowRecord, Book, Category, Publisher, BorrowRule
from django.utils import timezone
from datetime import timedelta

User = get_user_model()


# ─────────────────────────────────────────────
# FIXTURES
# ─────────────────────────────────────────────

@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def reader(db):
    return User.objects.create_user(
        username='reader', email='reader@test.com',
        password='123', role='READER'
    )


@pytest.fixture
def reader_b(db):
    return User.objects.create_user(
        username='reader_b', email='reader_b@test.com',
        password='123', role='READER'
    )


@pytest.fixture
def librarian(db):
    return User.objects.create_user(
        username='librarian', email='librarian@test.com',
        password='123', role='LIBRARIAN'
    )


@pytest.fixture
def book(db):
    category  = Category.objects.create(name="Test Category")
    publisher = Publisher.objects.create(name="Test Publisher")
    return Book.objects.create(
        title="Test Book",
        category=category,
        publisher=publisher,
        avail_quantity=5,
        total_quantity=10,
    )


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


def make_record(reader, librarian, book, status='BORROWED', due_offset_days=14):
    """Helper tạo BorrowRecord nhanh."""
    return BorrowRecord.objects.create(
        reader=reader,
        librarian=librarian,
        book=book,
        borrow_date=timezone.now(),
        due_date=timezone.now() + timedelta(days=due_offset_days),
        status=status,
    )


# ─────────────────────────────────────────────
# NHÓM 1 – PHÂN QUYỀN (Authentication & Authorization)
# ─────────────────────────────────────────────

@pytest.mark.django_db
class TestBorrowRecordPermission:

    # [BR-01] Chưa đăng nhập → không xem được danh sách
    def test_unauthenticated_cannot_list(self, api_client):
        res = api_client.get('/borrow-records/')
        assert res.status_code == 401

    # [BR-02] Reader không được gọi API checkout (/borrow-records/out/)
    def test_reader_cannot_checkout(self, api_client, reader, book):
        api_client.force_authenticate(user=reader)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': book.pk, 'reader_uuid': str(reader.pk)},
            format='json',
        )
        assert res.status_code == 403

    # [BR-03] Reader không được gọi API checkin (/borrow-records/{id}/in/)
    def test_reader_cannot_checkin(self, api_client, reader, librarian, book):
        record = make_record(reader, librarian, book)
        api_client.force_authenticate(user=reader)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'GOOD'},
            format='json',
        )
        assert res.status_code == 403


# ─────────────────────────────────────────────
# NHÓM 2 – DANH SÁCH (List & Filter)
# ─────────────────────────────────────────────

@pytest.mark.django_db
class TestBorrowRecordList:

    # [BR-04] Reader chỉ thấy record của chính mình, không thấy của người khác
    def test_reader_sees_only_own_records(self, api_client, reader, reader_b, librarian, book):
        make_record(reader_b, librarian, book)      # record của reader_b
        api_client.force_authenticate(user=reader)
        res = api_client.get('/borrow-records/')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        # Không có record nào chứa pk của reader_b
        assert all(str(reader_b.pk) not in str(item) for item in data)

    # [BR-05] Librarian thấy tất cả record
    def test_librarian_sees_all_records(self, api_client, reader, librarian, book):
        make_record(reader, librarian, book)
        api_client.force_authenticate(user=librarian)
        res = api_client.get('/borrow-records/')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert len(data) >= 1

    # [BR-06] Lọc theo status=BORROWED chỉ trả về record BORROWED
    def test_filter_by_status_borrowed(self, api_client, reader, librarian, book):
        make_record(reader, librarian, book, status='BORROWED')
        api_client.force_authenticate(user=librarian)
        res = api_client.get('/borrow-records/?status=BORROWED')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert all(item['status'] == 'BORROWED' for item in data)


# ─────────────────────────────────────────────
# NHÓM 3 – CHECKOUT (Thủ thư mượn sách cho độc giả)
# ─────────────────────────────────────────────

@pytest.mark.django_db
class TestCheckout:

    # [BR-07] Checkout hợp lệ → 201, tạo record BORROWED, giảm avail_quantity
    def test_checkout_success(self, api_client, librarian, reader, book, borrow_rule):
        qty_before = book.avail_quantity
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': book.pk, 'reader_id': reader.pk}, # Đổi thành reader_id cho khớp Serializer
            format='json',
)
        assert res.status_code == 201
        record = BorrowRecord.objects.get(pk=res.data['record_id'])
        assert record.status == 'BORROWED'
        book.refresh_from_db()
        assert book.avail_quantity == qty_before - 1

    # [BR-08] Checkout sách hết kho → 400
    def test_checkout_out_of_stock(self, api_client, librarian, reader, book):
        book.avail_quantity = 0
        book.save()
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': book.pk, 'reader_uuid': str(reader.pk)},
            format='json',
        )
        assert res.status_code == 400

    # [BR-09] Checkout reader không tồn tại → 400
    def test_checkout_invalid_reader(self, api_client, librarian, book):
        import uuid
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': book.pk, 'reader_uuid': str(uuid.uuid4())},
            format='json',
        )
        assert res.status_code == 400

    # [BR-10] Checkout reader bị khóa (is_active=False) → 400
    def test_checkout_inactive_reader(self, api_client, librarian, book, db):
        locked = User.objects.create_user(
            username='locked', email='locked@test.com',
            password='123', role='READER', is_active=False,
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': book.pk, 'reader_uuid': str(locked.pk)},
            format='json',
        )
        assert res.status_code == 400


# ─────────────────────────────────────────────
# NHÓM 4 – CHECKIN (Thủ thư nhận sách trả)
# ─────────────────────────────────────────────

@pytest.mark.django_db
class TestCheckin:

    # [BR-11] Trả đúng hạn → status RETURNED, tăng avail_quantity, không có phạt
    def test_checkin_on_time_no_fine(self, api_client, reader, librarian, book, borrow_rule):
        from elibrary.models import FineReceipt
        record = make_record(reader, librarian, book, due_offset_days=14)
        qty_before = book.avail_quantity
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'GOOD'},
            format='json',
        )
        assert res.status_code == 201
        record.refresh_from_db()
        assert record.status == 'RETURNED'
        book.refresh_from_db()
        assert book.avail_quantity == qty_before + 1
        assert not FineReceipt.objects.filter(record=record).exists()

    # [BR-12] Trả trễ → tự động tạo FineReceipt với số tiền đúng
    def test_checkin_overdue_creates_fine(self, api_client, reader, librarian, book, borrow_rule):
        from elibrary.models import FineReceipt
        overdue_days = 3
        record = BorrowRecord.objects.create(
            reader=reader, librarian=librarian, book=book,
            borrow_date=timezone.now() - timedelta(days=20),
            due_date=timezone.now() - timedelta(days=overdue_days),
            status='BORROWED',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'GOOD'},
            format='json',
        )
        assert res.status_code == 201
        fine = FineReceipt.objects.filter(record=record).first()
        assert fine is not None
        assert fine.amount == overdue_days * borrow_rule.fine_per_day

    # [BR-13] condition không hợp lệ → 400
    def test_checkin_invalid_condition(self, api_client, reader, librarian, book):
        record = make_record(reader, librarian, book)
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'PERFECT'},
            format='json',
        )
        assert res.status_code == 400
