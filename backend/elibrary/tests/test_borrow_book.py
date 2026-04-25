import pytest
from unittest.mock import MagicMock
from elibrary.models import Book, BorrowRecord, User
from elibrary.serializers import RequestBorrowSerializer
from django.utils import timezone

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

@pytest.mark.django_db
class TestBorrowBookLogic:
    def test_borrow_out_of_stock(self, out_of_stock_book, user):
        request = MagicMock()
        request.user = user

        data = {'book_id': out_of_stock_book.pk}
        serializer = RequestBorrowSerializer(data=data, context={'request': request})

        assert not serializer.is_valid()
        assert "Sách này hiện đã hết trong kho." in str(serializer.errors['book_id'])

    # [Logic-Borrow-02] Đang mượn cuốn đó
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