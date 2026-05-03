import pytest
from unittest.mock import MagicMock
from elibrary.models import Book, BorrowRecord, User
from elibrary.serializers import RequestBorrowSerializer
from django.utils import timezone
from rest_framework.test import APIClient


@pytest.fixture
def user(db):
    return User.objects.create_user(username="testuser", email="test@gmail.com")

@pytest.fixture
def out_of_stock_book(db):
    return Book.objects.create(
        title="Sách Hết Kho",
        avail_quantity=0,
        total_quantity=10
    )

@pytest.fixture
def available_book(db):
    return Book.objects.create(
        title="Sách Còn Hàng",
        avail_quantity=5,
        total_quantity=10
    )
def _make_request(user):
    req = MagicMock()
    req.user = user
    return req

@pytest.mark.django_db
class TestBorrowBookLogic:

    def setup_method(self):
        self.client = APIClient() #test API endpoint
    #Hết sách
    def test_borrow_out_of_stock(self, out_of_stock_book, user):
        request = MagicMock()
        request.user = user

        data = {'book_id': out_of_stock_book.pk}
        serializer = RequestBorrowSerializer(data=data, context={'request': request})

        assert not serializer.is_valid()
        assert "Sách này hiện đã hết trong kho." in str(serializer.errors['book_id'])

   #Đã có request
    @pytest.mark.parametrize('status', ['UNBORROW', 'BORROWED', 'OVERDUE'])
    def test_borrow_already_exists(self, available_book, user, status):

        BorrowRecord.objects.create(
            reader=user,
            book=available_book,
            status=status,
            borrow_date=timezone.now(),
            due_date=timezone.now()
        )

        request = MagicMock()
        request.user = user
        data = {'book_id': available_book.pk}
        serializer = RequestBorrowSerializer(data=data, context={'request': request})

        assert not serializer.is_valid()
        assert "Bạn đang có đơn mượn cuốn sách này rồi." in str(serializer.errors['book_id'])

    #Sách ko tồn tại
    def test_book_not_found(self, reader):
        s = RequestBorrowSerializer(
            data={'book_id': 999999},
            context={'request': _make_request(reader)},
        )

        assert not s.is_valid()
        assert "Không tìm thấy sách với ID này." in str(s.errors['book_id'])

    #Tạo request thành công
    def test_valid_request_creates_pending_request(self, reader, available_book):
        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )
        assert s.is_valid(), s.errors
        obj = s.save()

        assert obj.reader == reader
        assert obj.book == available_book
        assert obj.status == 'UNBORROW'

    #1 sách 1 request
    def test_multiple_requests_same_book(self, reader, available_book):
        s1 = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )
        assert s1.is_valid()
        s1.save()

        s2 = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )

        assert not s2.is_valid()
    #Mượn với rule mặc định nếu ko c rule trong db
    def test_no_borrow_rule(self, reader, available_book):
        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )

        assert s.is_valid()
        obj = s.save()

        # default 14 ngày
        assert (obj.due_date - obj.borrow_date).days == 14
    #Tạo request nhưng ko giảm kho
    def test_request_does_not_reduce_stock(self, reader, available_book):
        qty_before = available_book.avail_quantity

        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )

        assert s.is_valid()
        s.save()

        available_book.refresh_from_db()
        assert available_book.avail_quantity == qty_before

    def test_missing_request_context(self, available_book):
        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={}
        )

        assert not s.is_valid()
    #Reader truy cập API
    def test_reader_can_request_borrow(self, reader, available_book):
        self.client.force_authenticate(user=reader)

        res = self.client.post(
            '/borrow-records/request_borrow/',
            {'book_id': available_book.pk},
            format='json'
        )

        assert res.status_code == 201

    #Librarian bị chặn
    def test_librarian_cannot_request(self, librarian, available_book):
        self.client.force_authenticate(user=librarian)

        res = self.client.post(
            '/borrow-records/request_borrow/',
            {'book_id': available_book.pk},
            format='json'
        )

        assert res.status_code == 403

    def test_librarian_cannot_request_in_serializer(self, librarian, available_book):
        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(librarian)},
        )

        assert not s.is_valid()

    #chưa login
    def test_unauthenticated_cannot_request(self, available_book):
        res = self.client.post(
            '/borrow-records/request_borrow/',
            {'book_id': available_book.pk},
            format='json'
        )

        assert res.status_code == 401

    #mượn sau khi trả
    def test_can_request_again_after_returned(self, reader, available_book):
        BorrowRecord.objects.create(
            reader=reader,
            book=available_book,
            status='RETURNED',
            borrow_date=timezone.now(),
            due_date=timezone.now()
        )

        s = RequestBorrowSerializer(
            data={'book_id': available_book.pk},
            context={'request': _make_request(reader)},
        )

        assert s.is_valid(), s.errors