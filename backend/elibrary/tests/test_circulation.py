"""
NHÓM 3b – CIRCULATION API
Phủ: checkout (/borrow-records/out/), checkin (/borrow-records/{id}/in/),
     phân quyền, fine tự động, lọc theo reader.
"""

import pytest
from django.utils import timezone
from datetime import timedelta

from elibrary.models import BorrowRecord, FineReceipt


# ══════════════════════════════════════════════════════════════════
# CIRC-CHECKOUT – Thủ thư làm thủ tục mượn sách
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestCheckoutAPI:

    # [CIRC-01] Reader gọi checkout → 403
    def test_reader_cannot_checkout(self, api_client, reader, available_book):
        api_client.force_authenticate(user=reader)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': available_book.pk, 'reader_id': reader.pk},  # ← đổi
            format='json',
        )
        assert res.status_code == 403

    # [CIRC-02] Thủ thư checkout hợp lệ → 201, cập nhật record thành BORROWED
    def test_librarian_checkout_success(self, api_client, librarian, reader, available_book, borrow_rule):
        # Tạo UNBORROW record trước (reader đặt online)
        unborrow = BorrowRecord.objects.create(
            reader=reader, librarian=None, book=available_book,
            borrow_date=timezone.now(),
            due_date=timezone.now() + timedelta(days=14),
            status='UNBORROW',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': available_book.pk, 'reader_id': reader.pk},
            format='json',
        )
        assert res.status_code == 201
        assert 'record_id' in res.data

        unborrow.refresh_from_db()
        assert unborrow.status == 'BORROWED'
        assert unborrow.librarian == librarian

    # [CIRC-03] Checkout khi reader chưa có đơn UNBORROW → 400
    def test_checkout_without_unborrow_record_fails(self, api_client, librarian, reader, available_book, borrow_rule):
        # Không tạo UNBORROW record → backend từ chối
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': available_book.pk, 'reader_id': reader.pk},
            format='json',
        )
        assert res.status_code == 400

    # [CIRC-04] Checkout reader không tồn tại → 400
    def test_checkout_invalid_reader(self, api_client, librarian, available_book):
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': available_book.pk, 'reader_id': 999999},  # ← đổi: int không tồn tại
            format='json',
        )
        assert res.status_code == 400

    # [CIRC-05] Checkout reader bị khóa → 400
    def test_checkout_inactive_reader(self, api_client, librarian, available_book, db):
        from django.contrib.auth import get_user_model
        User = get_user_model()
        locked = User.objects.create_user(
            username='locked_reader', email='lr@test.com',
            password='123', role='READER', is_active=False,
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.post(
            '/borrow-records/out/',
            {'book_id': available_book.pk, 'reader_id': locked.pk},  # ← đổi
            format='json',
        )
        assert res.status_code == 400


# ══════════════════════════════════════════════════════════════════
# CIRC-CHECKIN – Thủ thư làm thủ tục trả sách
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestCheckinAPI:

    # [CIRC-06] Reader gọi checkin → 403
    def test_reader_cannot_checkin(self, api_client, reader, active_borrow_record):
        api_client.force_authenticate(user=reader)
        res = api_client.put(
            f'/borrow-records/{active_borrow_record.pk}/in/',
            {'condition': 'GOOD'},
            format='json',
        )
        assert res.status_code == 403

    # [CIRC-07] Trả sách đúng hạn → status RETURNED, tăng avail_quantity, không phạt
    def test_checkin_on_time_no_fine(
        self, api_client, librarian, available_book, active_borrow_record, borrow_rule
    ):
        api_client.force_authenticate(user=librarian)
        qty_before = available_book.avail_quantity
        res = api_client.put(
            f'/borrow-records/{active_borrow_record.pk}/in/',
            {'condition': 'GOOD'},
            format='json',
        )
        assert res.status_code == 201

        active_borrow_record.refresh_from_db()
        assert active_borrow_record.status == 'RETURNED'
        assert active_borrow_record.return_date is not None

        available_book.refresh_from_db()
        assert available_book.avail_quantity == qty_before + 1

        assert not FineReceipt.objects.filter(record=active_borrow_record).exists()

    # [CIRC-08] Trả sách trễ → tạo FineReceipt với số tiền đúng
    def test_checkin_overdue_creates_fine(
        self, api_client, librarian, reader, available_book, borrow_rule
    ):
        overdue_days = 3
        record = BorrowRecord.objects.create(
            reader=reader,
            librarian=librarian,
            book=available_book,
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

    # [CIRC-09] Trả sách tình trạng WORN → tạo FineReceipt 10.000đ
    def test_checkin_worn_creates_fine(
        self, api_client, librarian, reader, available_book, borrow_rule
    ):
        record = BorrowRecord.objects.create(
            reader=reader, librarian=librarian, book=available_book,
            borrow_date=timezone.now(), due_date=timezone.now() + timedelta(days=14),
            status='BORROWED',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'WORN'},
            format='json',
        )
        assert res.status_code == 201
        fine = FineReceipt.objects.filter(record=record).first()
        assert fine is not None
        assert fine.amount == 10000

    # [CIRC-10] Trả sách tình trạng DAMAGED → tạo FineReceipt 50.000đ
    def test_checkin_damaged_creates_fine(
        self, api_client, librarian, reader, available_book, borrow_rule
    ):
        record = BorrowRecord.objects.create(
            reader=reader, librarian=librarian, book=available_book,
            borrow_date=timezone.now(), due_date=timezone.now() + timedelta(days=14),
            status='BORROWED',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{record.pk}/in/',
            {'condition': 'DAMAGED'},
            format='json',
        )
        assert res.status_code == 201
        fine = FineReceipt.objects.filter(record=record).first()
        assert fine is not None
        assert fine.amount == 50000

    # [CIRC-11] Condition không hợp lệ → 400
    def test_checkin_invalid_condition(self, api_client, librarian, active_borrow_record):
        api_client.force_authenticate(user=librarian)
        res = api_client.put(
            f'/borrow-records/{active_borrow_record.pk}/in/',
            {'condition': 'PERFECT'},   # không nằm trong choices
            format='json',
        )
        assert res.status_code == 400


# ══════════════════════════════════════════════════════════════════
# CIRC-LIST – Danh sách phiếu mượn
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestBorrowRecordList:

    # [CIRC-12] Reader chỉ thấy phiếu của mình
    def test_reader_sees_only_own_records(
        self, api_client, reader, reader_b, available_book, librarian, borrow_rule
    ):
        BorrowRecord.objects.create(
            reader=reader_b, librarian=librarian, book=available_book,
            borrow_date=timezone.now(), due_date=timezone.now() + timedelta(days=14),
            status='BORROWED',
        )
        api_client.force_authenticate(user=reader)
        res = api_client.get('/borrow-records/')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert all(str(reader_b.pk) not in str(item) for item in data)

    # [CIRC-13] Librarian thấy tất cả phiếu
    def test_librarian_sees_all_records(
        self, api_client, librarian, reader, available_book, borrow_rule
    ):
        BorrowRecord.objects.create(
            reader=reader, librarian=librarian, book=available_book,
            borrow_date=timezone.now(), due_date=timezone.now() + timedelta(days=14),
            status='BORROWED',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.get('/borrow-records/')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert len(data) >= 1

    # [CIRC-14] Lọc theo status
    def test_filter_by_status(
        self, api_client, librarian, reader, available_book, borrow_rule
    ):
        BorrowRecord.objects.create(
            reader=reader, librarian=librarian, book=available_book,
            borrow_date=timezone.now(), due_date=timezone.now() + timedelta(days=14),
            status='BORROWED',
        )
        api_client.force_authenticate(user=librarian)
        res = api_client.get('/borrow-records/?status=BORROWED')
        data = res.data.get('results', res.data)
        assert all(item['status'] == 'BORROWED' for item in data)

    # [CIRC-15] Chưa xác thực → 401
    def test_unauthenticated_cannot_list(self, api_client):
        res = api_client.get('/borrow-records/')
        assert res.status_code == 401
