from rest_framework import serializers
from .models import (
    User, Category, Author, Publisher, Book,
    BorrowRecord, Reservation, FineReceipt, BorrowRule
)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['user_id', 'username', 'email', 'full_name', 'phone', 'role', 'is_active']
        # Không bao giờ trả về password trong API thông thường


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = '__all__'


class PublisherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Publisher
        fields = '__all__'


class BookSerializer(serializers.ModelSerializer):
    # Trả về thông tin chi tiết của Category thay vì chỉ ID khi GET
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Book
        fields = '__all__'


class BorrowRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = BorrowRecord
        fields = '__all__'


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = '__all__'


class FineReceiptSerializer(serializers.ModelSerializer):
    class Meta:
        model = FineReceipt
        fields = '__all__'


class BorrowRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = BorrowRule
        fields = '__all__'