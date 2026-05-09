"""
NHÓM 4 – RESERVATIONS (ĐẶT TRƯỚC SÁCH)
Phủ: CreateReservationSerializer, UpdateReservationSerializer,
     ReservationViewSet – tạo / duyệt / hủy.
"""

import pytest
from unittest.mock import MagicMock

from elibrary.models import Reservation
from elibrary.serializers import CreateReservationSerializer, UpdateReservationSerializer


def _make_request(user):
    req = MagicMock()
    req.user = user
    return req


# ══════════════════════════════════════════════════════════════════
# RES-CREATE – Tạo đơn đặt trước
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestCreateReservationSerializer:

    # [RES-01] Sách vẫn còn hàng → không cho đặt trước
    def test_cannot_reserve_in_stock_book(self, reader, available_book):
        s = CreateReservationSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Sách vẫn còn trong kho, hãy mượn trực tiếp.' in str(s.errors)

    # [RES-02] Đặt trước sách hết kho → hợp lệ
    def test_can_reserve_out_of_stock_book(self, reader, out_of_stock_book):
        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(reader)},
        )
        assert s.is_valid(), s.errors

    # [RES-03] Không tìm thấy sách → invalid
    def test_reserve_nonexistent_book(self, reader):
        s = CreateReservationSerializer(
            data={'book_id': 999999},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Không tìm thấy sách.' in str(s.errors)

    # [RES-04] Đặt trùng (PENDING đã tồn tại) → lỗi trong .create()
    def test_duplicate_reservation_raises_error(self, reader, out_of_stock_book):
        Reservation.objects.create(reader=reader, book=out_of_stock_book, status='PENDING')
        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(reader)},
        )
        assert s.is_valid()
        with pytest.raises(Exception):
            s.save()

    # [RES-05] Role không phải READER → invalid
    def test_non_reader_cannot_reserve(self, librarian, out_of_stock_book):
        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(librarian)},
        )
        assert not s.is_valid()
        assert 'Chỉ độc giả mới được đặt trước.' in str(s.errors)


# ══════════════════════════════════════════════════════════════════
# RES-UPDATE – Duyệt / từ chối đơn
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestUpdateReservationSerializer:

    # [RES-06] Reader duyệt đơn → bị từ chối
    def test_reader_cannot_approve(self, reader, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'FULFILLED'},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Chỉ thủ thư mới có quyền duyệt đơn.' in str(s.errors)

    # [RES-07] Thủ thư duyệt đơn PENDING → hợp lệ
    def test_librarian_can_approve_pending(self, librarian, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'FULFILLED'},
            context={'request': _make_request(librarian)},
        )
        assert s.is_valid(), s.errors
        updated = s.save()
        assert updated.status == 'FULFILLED'

    # [RES-08] Thủ thư duyệt đơn không phải PENDING → lỗi
    def test_cannot_approve_non_pending(self, librarian, out_of_stock_book, reader):
        already = Reservation.objects.create(
            reader=reader, book=out_of_stock_book, status='FULFILLED'
        )
        s = UpdateReservationSerializer(
            instance=already,
            data={'status': 'FULFILLED'},
            context={'request': _make_request(librarian)},
        )
        assert not s.is_valid()
        assert 'Chỉ có thể duyệt đơn đang chờ xử lý.' in str(s.errors)

    # [RES-09] Trạng thái không hợp lệ → lỗi
    def test_invalid_status_value(self, librarian, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'HACKED'},
            context={'request': _make_request(librarian)},
        )
        assert not s.is_valid()


# ══════════════════════════════════════════════════════════════════
# RES-API – Endpoint
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestReservationAPI:

    # [RES-10] Reader tạo đặt trước thành công → 201
    def test_reader_create_reservation(self, api_client, reader, out_of_stock_book):
        api_client.force_authenticate(user=reader)
        res = api_client.post('/reservations/', {'book_id': out_of_stock_book.pk}, format='json')
        assert res.status_code == 201

    # [RES-11] Reader thấy đúng đơn của mình
    def test_reader_sees_own_reservations(
        self, api_client, reader, reader_b, out_of_stock_book
    ):
        Reservation.objects.create(reader=reader, book=out_of_stock_book, status='PENDING')
        Reservation.objects.create(reader=reader_b, book=out_of_stock_book, status='PENDING')
        api_client.force_authenticate(user=reader)
        res = api_client.get('/reservations/')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert all(str(reader_b.pk) not in str(item) for item in data)

    # [RES-12] Reader hủy đơn PENDING của mình → 204
    def test_reader_can_cancel_pending(self, api_client, reader, pending_reservation):
        api_client.force_authenticate(user=reader)
        res = api_client.delete(f'/reservations/{pending_reservation.pk}/')
        assert res.status_code == 204
        assert not Reservation.objects.filter(pk=pending_reservation.pk).exists()

    # [RES-13] Hủy đơn không phải PENDING → 400
    def test_cannot_cancel_fulfilled(self, api_client, reader, out_of_stock_book):
        res_obj = Reservation.objects.create(
            reader=reader, book=out_of_stock_book, status='FULFILLED'
        )
        api_client.force_authenticate(user=reader)
        res = api_client.delete(f'/reservations/{res_obj.pk}/')
        assert res.status_code == 400

    # [RES-14] Chưa đăng nhập → 401
    def test_unauthenticated_cannot_create(self, api_client, out_of_stock_book):
        res = api_client.post('/reservations/', {'book_id': out_of_stock_book.pk}, format='json')
        assert res.status_code == 401
