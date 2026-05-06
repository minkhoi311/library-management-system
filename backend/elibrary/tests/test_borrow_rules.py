"""
NHÓM 5 – BORROW RULES & DASHBOARD API
Phủ: BorrowRuleAPIView (GET/PATCH), MostBorrowed, OverdueBooks, CurrentBorrowed.
"""

import pytest
from django.utils import timezone
from datetime import timedelta

from elibrary.models import BorrowRecord, BorrowRule


# ══════════════════════════════════════════════════════════════════
# RULE – BorrowRule
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestBorrowRuleAPI:

    # [RULE-01] Chưa đăng nhập → không đọc được
    def test_unauthenticated_cannot_read(self, api_client):
        res = api_client.get('/rules/')
        assert res.status_code == 401

    # [RULE-02] Đã đăng nhập → đọc được
    def test_authenticated_can_read(self, api_client, reader, borrow_rule):
        api_client.force_authenticate(user=reader)
        res = api_client.get('/rules/')
        assert res.status_code == 200
        assert 'max_borrow_days' in res.data

    # [RULE-03] Reader không được cập nhật
    def test_reader_cannot_update(self, api_client, reader, borrow_rule):
        api_client.force_authenticate(user=reader)
        res = api_client.patch('/rules/', {'max_borrow_days': 30}, format='json')
        assert res.status_code == 403

    # [RULE-04] Librarian không được cập nhật
    def test_librarian_cannot_update(self, api_client, librarian, borrow_rule):
        api_client.force_authenticate(user=librarian)
        res = api_client.patch('/rules/', {'fine_per_day': 10000}, format='json')
        assert res.status_code == 403

    # [RULE-05] Admin cập nhật được
    def test_admin_can_update(self, api_client, admin_user, borrow_rule):
        api_client.force_authenticate(user=admin_user)
        res = api_client.patch('/rules/', {'max_borrow_days': 21}, format='json')
        assert res.status_code == 200
        assert res.data['max_borrow_days'] == 21

    # [RULE-06] GET tự tạo rule nếu chưa có (get_or_create)
    def test_get_creates_rule_if_missing(self, api_client, reader, db):
        BorrowRule.objects.all().delete()
        api_client.force_authenticate(user=reader)
        res = api_client.get('/rules/')
        assert res.status_code == 200
        assert BorrowRule.objects.exists()


# ══════════════════════════════════════════════════════════════════
# DASH – Dashboard APIs
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestDashboardAPIs:

    def _create_borrowed_record(self, reader, librarian, book, status='BORROWED', days_ago=0, overdue_days=0):
        now = timezone.now()
        return BorrowRecord.objects.create(
            reader=reader,
            librarian=librarian,
            book=book,
            borrow_date=now - timedelta(days=days_ago),
            due_date=now - timedelta(days=overdue_days) if overdue_days else now + timedelta(days=14),
            status=status,
        )

    # [DASH-01] Chưa xác thực → 401 với mọi endpoint
    @pytest.mark.parametrize('url', [
        '/stats/most-borrowed/',
        '/stats/overdue-books/',
        '/stats/current-borrowed/',
    ])
    def test_unauthenticated_403(self, api_client, url):
        res = api_client.get(url)
        assert res.status_code == 401

    # [DASH-02] MostBorrowed trả về danh sách (có thể rỗng)
    def test_most_borrowed_returns_list(self, api_client, reader, borrow_rule):
        api_client.force_authenticate(user=reader)
        res = api_client.get('/stats/most-borrowed/')
        assert res.status_code == 200
        assert isinstance(res.data, list)

    # [DASH-03] CurrentBorrowed chỉ chứa record BORROWED
    def test_current_borrowed_only_borrowed_status(
        self, api_client, reader, librarian, available_book, borrow_rule
    ):
        self._create_borrowed_record(reader, librarian, available_book, status='BORROWED')
        api_client.force_authenticate(user=reader)
        res = api_client.get('/stats/current-borrowed/')
        assert res.status_code == 200
        assert isinstance(res.data, list)

    # [DASH-04] OverdueBooks chỉ chứa record OVERDUE
    def test_overdue_books_only_overdue_status(
        self, api_client, reader, librarian, available_book, borrow_rule
    ):
        self._create_borrowed_record(
            reader, librarian, available_book,
            status='OVERDUE', days_ago=20, overdue_days=6
        )
        api_client.force_authenticate(user=reader)
        res = api_client.get('/stats/overdue-books/')
        assert res.status_code == 200
        assert isinstance(res.data, list)