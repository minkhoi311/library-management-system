"""
NHÓM 4 – RESERVATIONS (ĐẶT TRƯỚC SÁCH)
"""

import pytest
from unittest.mock import MagicMock
from rest_framework import serializers

from elibrary.models import Reservation
from elibrary.serializers import CreateReservationSerializer, UpdateReservationSerializer


def _make_request(user):
    req = MagicMock()
    req.user = user
    return req


# ══════════════════════════════════════════════════════════════════
# RES-CREATE
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestCreateReservationSerializer:

    def test_cannot_reserve_in_stock_book(self, reader, available_book):
        s = CreateReservationSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Sách vẫn còn trong kho' in str(s.errors)

    def test_can_reserve_out_of_stock_book(self, reader, out_of_stock_book):
        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(reader)},
        )
        assert s.is_valid(), s.errors

        obj = s.save()
        assert obj.pk is not None
        assert obj.reader == reader
        assert obj.book == out_of_stock_book

    def test_reserve_nonexistent_book(self, reader):
        s = CreateReservationSerializer(
            data={'book_id': 999999},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Không tìm thấy sách' in str(s.errors)

    def test_duplicate_reservation_raises_validation_error(self, reader, out_of_stock_book):
        Reservation.objects.create(reader=reader, book=out_of_stock_book, status='PENDING')

        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(reader)},
        )

        assert s.is_valid()

        with pytest.raises(serializers.ValidationError):
            s.save()

    def test_non_reader_cannot_reserve(self, librarian, out_of_stock_book):
        s = CreateReservationSerializer(
            data={'book_id': out_of_stock_book.pk},
            context={'request': _make_request(librarian)},
        )
        assert not s.is_valid()
        assert 'Chỉ độc giả' in str(s.errors)


# ══════════════════════════════════════════════════════════════════
# RES-UPDATE
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestUpdateReservationSerializer:

    def test_reader_cannot_approve(self, reader, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'FULFILLED'},
            context={'request': _make_request(reader)},
        )
        assert not s.is_valid()
        assert 'Chỉ thủ thư' in str(s.errors)

    def test_librarian_can_approve_pending(self, librarian, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'FULFILLED'},
            context={'request': _make_request(librarian)},
        )
        assert s.is_valid(), s.errors

        updated = s.save()
        assert updated.status == 'FULFILLED'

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
        assert 'Chỉ có thể duyệt đơn' in str(s.errors)

    def test_invalid_status_value(self, librarian, pending_reservation):
        s = UpdateReservationSerializer(
            instance=pending_reservation,
            data={'status': 'HACKED'},
            context={'request': _make_request(librarian)},
        )
        assert not s.is_valid()


# ══════════════════════════════════════════════════════════════════
# RES-API
# ══════════════════════════════════════════════════════════════════

@pytest.mark.django_db
class TestReservationAPI:

    def test_reader_create_reservation(self, api_client, reader, out_of_stock_book):
        api_client.force_authenticate(user=reader)

        res = api_client.post('/reservations/', {'book_id': out_of_stock_book.pk}, format='json')

        assert res.status_code == 201
        assert Reservation.objects.count() == 1

    def test_reader_sees_own_reservations(
        self, api_client, reader, reader_b, out_of_stock_book
    ):
        Reservation.objects.create(reader=reader, book=out_of_stock_book, status='PENDING')
        Reservation.objects.create(reader=reader_b, book=out_of_stock_book, status='PENDING')

        api_client.force_authenticate(user=reader)
        res = api_client.get('/reservations/')

        assert res.status_code == 200
        data = res.data.get('results', res.data)

        assert all(item.get('reader_name') == reader.full_name for item in data)

    def test_reader_can_cancel_pending(self, api_client, reader, pending_reservation):
        api_client.force_authenticate(user=reader)

        res = api_client.delete(f'/reservations/{pending_reservation.pk}/')

        assert res.status_code == 204
        assert not Reservation.objects.filter(pk=pending_reservation.pk).exists()

    def test_cannot_cancel_fulfilled(self, api_client, reader, out_of_stock_book):
        res_obj = Reservation.objects.create(
            reader=reader, book=out_of_stock_book, status='FULFILLED'
        )

        api_client.force_authenticate(user=reader)
        res = api_client.delete(f'/reservations/{res_obj.pk}/')

        assert res.status_code == 400

    def test_unauthenticated_cannot_create(self, api_client, out_of_stock_book):
        res = api_client.post('/reservations/', {'book_id': out_of_stock_book.pk}, format='json')

        assert res.status_code == 401