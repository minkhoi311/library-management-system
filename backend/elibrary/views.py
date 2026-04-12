from django.contrib.auth import authenticate, get_user_model
from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from rest_framework.views import APIView
from rest_framework.authtoken.models import Token
from django.db.models import Count

from .models import Category, Book, BorrowRecord, BorrowRule
from .serializers import (
    CategorySerializer, BookSerializer, BorrowRecordSerializer,
    BorrowRuleSerializer, RegisterSerializer, UserProfileUpdateSerializer
)

User = get_user_model()


# --- NHÓM 1: AUTHENTICATION & PROFILE ---
class LoginAPIView(APIView):
    permission_classes = [AllowAny]  # Đổi thành AllowAny cho rõ nghĩa thay vì mảng rỗng []

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)

        if user is not None:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                'access_token': token.key,
                'user': {
                    'id': user.pk,
                    'username': user.username,
                    'email': user.email,
                    'full_name': user.full_name,
                    'role': user.role,
                    'phone': user.phone,
                    'address': user.address,
                    'avatar': user.avatar.url if user.avatar else None
                }
            }, status=status.HTTP_200_OK)
        else:
            return Response(
                {'error': 'Tên đăng nhập hoặc mật khẩu không đúng'},
                status=status.HTTP_401_UNAUTHORIZED
            )


class RegisterAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer


class UserProfileUpdateAPIView(generics.UpdateAPIView):
    serializer_class = UserProfileUpdateSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


# --- NHÓM 2: CATALOG API (Quản lý Sách & Danh mục) ---
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Book.objects.all()
        title = self.request.query_params.get('title', None)
        if title is not None:
            queryset = queryset.filter(title__icontains=title)
        return queryset


# --- NHÓM 3: CIRCULATION API (Mượn/Trả Sách) ---
class BorrowedBooksListAPIView(generics.ListAPIView):
    serializer_class = BorrowRecordSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Thêm chốt chặn an toàn để tránh lỗi 500 AnonymousUser
        if not user.is_authenticated:
            return BorrowRecord.objects.none()

        return BorrowRecord.objects.filter(
            reader=user,
            status__in=['BORROWED', 'OVERDUE']
        ).order_by('-borrow_date')


class BorrowRecordViewSet(viewsets.ModelViewSet):
    queryset = BorrowRecord.objects.all()
    serializer_class = BorrowRecordSerializer

    @action(detail=False, methods=['post'], url_path='out')
    def checkout_book(self, request):
        return Response({"message": "Làm thủ tục mượn sách thành công!"}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['put'], url_path='in')
    def checkin_book(self, request):
        return Response({"message": "Làm thủ tục trả sách thành công!"}, status=status.HTTP_200_OK)


# class BorrowRuleViewSet(viewsets.ModelViewSet):
#     queryset = BorrowRule.objects.all()
#     serializer_class = BorrowRuleSerializer
#
#     def perform_create(self, serializer):
#         serializer.save(admin=self.request.user)
class BorrowRuleViewSet(viewsets.ModelViewSet):
    queryset = BorrowRule.objects.all()
    serializer_class = BorrowRuleSerializer

    def get_object(self):

        obj, created = BorrowRule.objects.get_or_create(pk=1, defaults={
            'max_borrow_days': 14,
            'fine_per_day': 5000,
            'max_renew_times': 1,
            'max_renew_days': 7
        })
        return obj

    def list(self, request, *args, **kwargs):

        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def create(self, request, *args, **kwargs):

        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

class MostBorrowedAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = (
            BorrowRecord.objects
            .values('book__title')
            .annotate(borrow_count=Count('record_id'))
            .order_by('-borrow_count')[:5]
        )

        result = [
            {
                "book_title": item["book__title"],
                "borrow_count": item["borrow_count"]
            }
            for item in data
        ]

        return Response(result)

class OverdueBooksAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = BorrowRecord.objects.filter(status='OVERDUE')[:5]

        result = [
            {
                "book_title": r.book.title,
                "reader_name": r.reader.full_name,
                "due_date": r.due_date
            }
            for r in data
        ]

        return Response(result)

class CurrentBorrowedAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = BorrowRecord.objects.filter(status='BORROWED')

        result = [
            {
                "book_title": r.book.title,
                "reader_name": r.reader.full_name,
                "borrow_date": r.borrow_date
            }
            for r in data
        ]

        return Response(result)