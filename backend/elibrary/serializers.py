from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import (
    Category, Author, Publisher, Book,
    BorrowRecord, Reservation, FineReceipt, BorrowRule
)

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['user_id', 'username', 'email', 'full_name', 'phone', 'role', 'is_active']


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
    category_name = serializers.CharField(source='category.name', read_only=True)
    book_cover = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = '__all__'

    def get_book_cover(self, obj):
        if obj.book_cover:
            return obj.book_cover.url
        return None

    def get_queryset(self):
        queryset = Book.objects.all()
        title = self.request.query_params.get('title', None)
        category_id = self.request.query_params.get('category', None)
        if title:
            queryset = queryset.filter(title__icontains=title)
        if category_id:
            queryset = queryset.filter(category_id=category_id)  # Dòng mới

        return queryset

    def to_representation(self, instance):
        ret = super().to_representation(instance)
        if instance.authors.exists():
            ret['authors'] = [author.name for author in instance.authors.all()]
        else:
            ret['authors'] = 'Đang cập nhật'
        if instance.publisher:
            ret['publisher'] = instance.publisher.name
        else:
            ret['publisher'] = 'Đang cập nhật'
        return ret


class BorrowRecordSerializer(serializers.ModelSerializer):
    book = BookSerializer(read_only=True)
    is_overdue = serializers.SerializerMethodField()
    id = serializers.IntegerField(source='record_id', read_only=True)

    class Meta:
        model = BorrowRecord
        fields = '__all__'

    def get_is_overdue(self, obj):
        return obj.status == 'OVERDUE'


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
        read_only_fields = ['admin']


# --- PHẦN AUTHENTICATION & PROFILE ---
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        # Tạo user với các trường cơ bản
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        # Gán role (mặc định là READER) rồi lưu lại
        user.role = validated_data.get('role', 'READER')
        user.save()

        return user


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['full_name', 'phone', 'address', 'avatar']

    def to_representation(self, instance):
        img = super().to_representation(instance)

        if instance.avatar:
            img['avatar'] = instance.avatar.url
        return img