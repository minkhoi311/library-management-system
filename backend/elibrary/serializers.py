#-*- coding: utf-8 -*-
from django.contrib.auth import get_user_model, authenticate
import cloudinary
from cloudinary.uploader import upload
from rest_framework import serializers
from django.utils import timezone
from datetime import timedelta
from .models import (
    Category, Book, BorrowRecord, Reservation, FineReceipt, BorrowRule
)

User = get_user_model()

# --- NHÓM 1: AUTHENTICATION & PROFILE ---
class UserSerializer(serializers.ModelSerializer):
    user_uuid = serializers.UUIDField(source='id', read_only=True)

    class Meta:
        model = User
        fields = ['user_uuid', 'username', 'email', 'full_name', 'phone', 'role', 'is_active', 'avatar']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email này đã được sử dụng.")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        user.role = 'READER'
        user.save()
        return user

class LoginSerializer(serializers.Serializer):
    User = get_user_model()

    def validate(self, data):
        user = authenticate(
            username=data.get('username'),
            password=data.get('password')
        )

        if user is None:
            raise serializers.ValidationError({
                "detail": "Tên đăng nhập hoặc mật khẩu không chính xác."
            })

        if not user.is_active:
            raise serializers.ValidationError({
                "detail": "Tài khoản của bạn đã bị khóa."
            })

        data['user'] = user
        return data

class UserProfileUpdateSerializer(serializers.ModelSerializer):
    avatar = serializers.ImageField(required=False, allow_null=True, write_only=True)

    class Meta:
        model = User
        fields = ['full_name', 'phone', 'address', 'avatar']

    def validate_phone(self, value):
        if not value:
            raise serializers.ValidationError("Số điện thoại không được để trống.")

        if not value.isdigit():
            raise serializers.ValidationError("Số điện thoại chỉ được chứa các chữ số.")

        if not (10 <= len(value) <= 11):
            raise serializers.ValidationError("Số điện thoại phải có độ dài từ 10 đến 11 số.")

        return value

    def validate_avatar(self, file):
        if not file:
            return None

        try:
            user_id = getattr(self.instance, 'id', 'temp')

            result = upload(
                file,
                folder='avatars/',
                public_id=f'user_{user_id}',
                overwrite=True,
                resource_type='image',
            )
            return result.get('secure_url')

        except Exception:
            raise serializers.ValidationError("Upload avatar thất bại.")

    def update(self, instance, validated_data):
        avatar_url = validated_data.pop('avatar', serializers.empty)
        if avatar_url is not serializers.empty:
            instance.avatar = avatar_url

        return super().update(instance, validated_data)

    def to_representation(self, instance):
        ret = super().to_representation(instance)
        ret['avatar'] = instance.avatar
        return ret


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(required=True, write_only=True)
    new_password = serializers.CharField(required=True, write_only=True)

    def validate_old_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Mật khẩu cũ không chính xác.")
        return value

    def validate_new_password(self, value):
        if len(value) < 3:
            raise serializers.ValidationError("Mật khẩu mới phải có ít nhất 3 ký tự.")
        return value

    def save(self, **kwargs):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()
        return user


# --- NHÓM 2: CATALOG API ---
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class BookSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    book_cover = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = '__all__'

    def to_representation(self, instance):
        ret = super().to_representation(instance)
        if instance.authors.exists():
            ret['authors'] = [author.name for author in instance.authors.all()]
        else:
            ret['authors'] = 'Đang cập nhật'
        ret['publisher'] = instance.publisher.name if instance.publisher else 'Đang cập nhật'
        return ret

    def get_book_cover(self, obj):
        if obj.book_cover:
            return obj.book_cover.url
        return None


class RequestBorrowSerializer(serializers.Serializer):
    book_id = serializers.IntegerField(required=True)

    def validate_book_id(self, value):
        try:
            book = Book.objects.get(pk=value)
            if book.avail_quantity <= 0:
                raise serializers.ValidationError("Sách này hiện đã hết trong kho.")
            return value
        except Book.DoesNotExist:
            raise serializers.ValidationError("Không tìm thấy sách với ID này.")

    def create(self, validated_data):
        user = self.context['request'].user
        book = Book.objects.get(pk=validated_data['book_id'])
        rule = BorrowRule.objects.first()
        max_days = rule.max_borrow_days if rule else 14
        now = timezone.now()

        # 1. Tạo record với trạng thái UNBORROW, librarian = None
        record = BorrowRecord.objects.create(
            reader=user,
            librarian=None,
            book=book,
            borrow_date=now,
            due_date=now + timedelta(days=max_days),
            status='UNBORROW'
        )

        return record


# elibrary/serializers.py
    def validate(self, data):
        request = self.context.get('request')
        if not request:
            raise serializers.ValidationError("Thiếu request.")

        user = request.user

        if user.role != 'READER':
            raise serializers.ValidationError("Chỉ độc giả mới được mượn sách.")

        book = Book.objects.get(pk=data['book_id'])

        already_borrowed = BorrowRecord.objects.filter(
            reader=user,
            book=book,
            status__in=['UNBORROW', 'BORROWED', 'OVERDUE']
        ).exists()

        if already_borrowed:
            raise serializers.ValidationError({
                "book_id": "Bạn đang có đơn mượn cuốn sách này rồi."
            })

        return data

class ReservationSerializer(serializers.ModelSerializer):
    # Dùng ReadOnlyField để lấy đúng cái chúng ta muốn hiển thị
    # và CHẶN đứng việc lồng các object phức tạp vào JSON
    book = serializers.ReadOnlyField(source='book.title')
    reader = serializers.ReadOnlyField(source='reader.username')

    class Meta:
        model = Reservation
        # Chỉ lấy đúng 5 trường này, không thừa một chữ nào
        fields = ['pk', 'book', 'reader', 'reserve_date', 'status']

# --- 2. POST /reservations/ (Độc giả tạo đơn) ---
class CreateReservationSerializer(serializers.Serializer):
    book_id = serializers.IntegerField(required=True)

    def validate(self, data):
        if getattr(self.context['request'].user, 'role', '') != 'READER':
            raise serializers.ValidationError({"detail": "Chỉ độc giả mới được đặt trước."})
        return data

    def validate_book_id(self, value):
        book = Book.objects.filter(pk=value).first()
        if not book:
            raise serializers.ValidationError("Không tìm thấy sách.")
        if book.avail_quantity > 0:
            raise serializers.ValidationError("Sách vẫn còn trong kho, hãy mượn trực tiếp.")
        return value

    def create(self, validated_data):
        user = self.context['request'].user
        book = Book.objects.get(pk=validated_data['book_id'])

        if Reservation.objects.filter(reader=user, book=book, status__in=['PENDING']).exists():
            raise serializers.ValidationError({"detail": "Bạn đã đặt trước cuốn sách này rồi."})

        return Reservation.objects.create(reader=user, book=book, status='PENDING')


# --- 3. PATCH /reservations/<id>/ (Thủ thư duyệt đơn) --- Chưa làm
class UpdateReservationSerializer(serializers.ModelSerializer):
    status = serializers.ChoiceField(choices=[('PENDING', 'Pending'), ('FULFILLED', 'Fulfilled')])
    class Meta:
        model = Reservation
        fields = ['status']

    def validate(self, data):
        # Lấy user từ context của request
        request = self.context.get('request')
        user = request.user
        # 1. Kiểm tra quyền: Chỉ LIBRARIAN mới được sửa status
        if getattr(user, 'role', '') != 'LIBRARIAN':
            raise serializers.ValidationError("Chỉ thủ thư mới có quyền duyệt đơn.")


        # Đổi thành FULFILLED thay vì READY_FOR_PICKUP
        if value == 'FULFILLED':
            if getattr(user, 'role', '') not in ['LIBRARIAN', 'ADMIN']:
                raise serializers.ValidationError("Chỉ thủ thư mới có quyền duyệt đơn.")
            if instance.status != 'PENDING':
                raise serializers.ValidationError("Chỉ có thể duyệt đơn đang chờ xử lý.")
        else:
            raise serializers.ValidationError("Trạng thái không hợp lệ.")
        return value

        # 2. Kiểm tra trạng thái hiện tại: Chỉ được duyệt đơn đang PENDING
        # self.instance chính là bản ghi hiện tại trong Database
        if self.instance.status != 'PENDING':
            raise serializers.ValidationError("Chỉ có thể duyệt đơn đang chờ xử lý.")

        return data
        #instance = self.instance


    def update(self, instance, validated_data):
        instance.status = validated_data.get('status', instance.status)
        # Lưu lại người duyệt khi đơn hoàn thành
        if instance.status == 'FULFILLED':
            instance.librarian = self.context['request'].user
        instance.save()
        return instance

# --- NHÓM 3: CIRCULATION API ---
class BorrowRecordSerializer(serializers.ModelSerializer):
    book = BookSerializer(read_only=True)
    is_overdue = serializers.SerializerMethodField()

    class Meta:
        model = BorrowRecord
        fields = '__all__'

    def get_is_overdue(self, obj):
        return obj.status == 'OVERDUE'


class CheckoutSerializer(serializers.Serializer):
    book_id = serializers.IntegerField(required=True)
    reader_uuid = serializers.UUIDField(required=True)

    def validate_book_id(self, value):
        try:

            return Book.objects.get(pk=value) # Trả về luôn object thay vì ID để dùng ở create

            book = Book.objects.get(pk=value)
            if book.avail_quantity <= 0:
                raise serializers.ValidationError("Sách này hiện đã hết trong kho.")
            return value

        except Book.DoesNotExist:
            raise serializers.ValidationError("Không tìm thấy sách với ID này.")

    def validate_reader_uuid(self, value):
        try:

            user = User.objects.get(pk=value, role='READER') # Dùng pk để tránh lỗi user_id

            user = User.objects.get(pk=value, role='READER')
            if not user.is_active:
                raise serializers.ValidationError("Tài khoản độc giả này đã bị khóa.")
            return user # Trả về object
        except User.DoesNotExist:
            raise serializers.ValidationError("Không tìm thấy độc giả hợp lệ.")
        
    def create(self, validated_data):

        book = validated_data['book_id']     # Lúc này đã là object Book
        reader = validated_data['reader_uuid'] # Lúc này đã là object User

        book = Book.objects.get(pk=validated_data['book_id'])
        reader = User.objects.get(pk=validated_data['reader_uuid'])

        rule = BorrowRule.objects.first()
        max_days = rule.max_borrow_days if rule else 14
        now = timezone.now()

        record = BorrowRecord.objects.create(
            book=book,
            reader=reader,
            librarian=self.context['request'].user,  # Thủ thư đang thao tác
            borrow_date=now,
            due_date=now + timedelta(days=max_days),
            status='BORROWED'
        )
        book.avail_quantity -= 1
        book.save()
        return record


class CheckinSerializer(serializers.Serializer):
    condition = serializers.ChoiceField(choices=['GOOD', 'DAMAGED', 'LOST'], required=True)

    def update(self, instance, validated_data):
        from django.utils import timezone

        instance.status = 'RETURNED'
        instance.return_date = timezone.now()
        instance.save()

        # Cộng lại số lượng sách
        book = instance.book
        book.avail_quantity += 1
        book.save()

        # Tính phạt nếu trễ hạn
        if instance.return_date > instance.due_date:
            rule = BorrowRule.objects.first()
            if rule:
                overdue_days = (instance.return_date.date() - instance.due_date.date()).days
                fine_amount = overdue_days * rule.fine_per_day
                FineReceipt.objects.get_or_create(
                    record=instance,
                    defaults={
                        'amount': fine_amount,
                        'reason': f'Trả sách trễ {overdue_days} ngày'
                    }
                )
        return instance


# --- NHÓM 6: SYSTEM RULES ---
class BorrowRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = BorrowRule
        fields = '__all__'
        read_only_fields = ['admin']

    def validate(self, data):
        fields = [
            'max_borrow_days',
            'fine_per_day',
            'max_renew_times',
            'max_renew_days'
        ]

        for field in fields:
            value = data.get(field)
            if value is not None and value < 0:
                raise serializers.ValidationError({
                    field: "Không được nhập số âm."
                })

        return data




class MostBorrowedSerializer(serializers.Serializer):
    book_title = serializers.CharField()
    borrow_count = serializers.IntegerField()

class OverdueBookSerializer(serializers.Serializer):
    book_title = serializers.CharField()
    reader_name = serializers.CharField()
    due_date = serializers.DateTimeField()

class CurrentBorrowedSerializer(serializers.Serializer):
    book_title = serializers.CharField()
    reader_name = serializers.CharField()
    borrow_date = serializers.DateTimeField()