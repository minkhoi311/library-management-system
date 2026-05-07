from django.contrib.auth import get_user_model, authenticate
from rest_framework import viewsets, status, generics, parsers, mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly, SAFE_METHODS
from rest_framework.authtoken.models import Token
from django.db.models import Count, F

from .models import Category, Book, BorrowRecord, BorrowRule, Reservation
from .serializers import (
    UserSerializer, RegisterSerializer, LoginSerializer, UserProfileUpdateSerializer, ChangePasswordSerializer,
    CategorySerializer, BookSerializer, BorrowRecordSerializer,
    BorrowRuleSerializer, CheckoutSerializer, CheckinSerializer, RequestBorrowSerializer, CreateReservationSerializer,
    ReservationSerializer, UpdateReservationSerializer, MostBorrowedSerializer, CurrentBorrowedSerializer, OverdueBookSerializer
)
from .permissions import (
    IsLibrarianOrAdmin,
    IsAdminOnly,
    IsOwnerOrLibrarianOrAdmin,
    IsReaderOnly,
)

User = get_user_model()


# --- NHÓM 1: AUTHENTICATION & PROFILE ---
class RegisterAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# 2. VIEWSET QUẢN LÝ USER (Đăng nhập, Profile)
class UserViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]

    def get_queryset(self):
        queryset = User.objects.all()
        username = self.request.query_params.get('username', '').strip()
        if username:
            queryset = queryset.filter(username__iexact=username, role='READER')
        return queryset

    def get_permissions(self):
        if self.action == 'list':
            return [IsLibrarianOrAdmin()]  # Chỉ thủ thư mới được tìm user
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get_serializer_class(self):
        if self.action == 'current_user':
            if self.request.method == 'PATCH':
                return UserProfileUpdateSerializer
            return UserSerializer
        if self.action == 'change_password':
            return ChangePasswordSerializer
        return UserSerializer

    def create(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "token": token.key,
            "user": UserSerializer(user).data
        }, status=status.HTTP_200_OK)

    @action(methods=['get', 'patch'], url_path='current-user', detail=False)
    def current_user(self, request):
        user = request.user
        if request.method == 'PATCH':
            serializer = self.get_serializer(user, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(UserSerializer(user).data, status=status.HTTP_200_OK)

    @action(methods=['patch'], url_path='current-user/change-password', detail=False)
    def change_password(self, request):
        serializer = self.get_serializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"message": "Thay đổi mật khẩu thành công!"}, status=status.HTTP_200_OK)

# --- NHÓM 2: CATALOG API ---
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [AllowAny()]
        return [IsAdminOnly()]


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.select_related('category', 'publisher').prefetch_related('authors').all().order_by('book_id')
    serializer_class = BookSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = super().get_queryset()
        title = self.request.query_params.get('title')
        category_id = self.request.query_params.get('category')

        if title:
            queryset = queryset.filter(title__icontains=title)
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        return queryset


# --- NHÓM 3: CIRCULATION API ---
class BorrowRecordViewSet(mixins.ListModelMixin,
                          mixins.RetrieveModelMixin,
                          viewsets.GenericViewSet):
    permission_classes = [IsOwnerOrLibrarianOrAdmin]

    def get_serializer_class(self):
        if self.action == 'checkout_book':
            return CheckoutSerializer
        if self.action == 'checkin_book':
            return CheckinSerializer
        if self.action == 'request_borrow':
            return RequestBorrowSerializer
        return BorrowRecordSerializer

    def get_queryset(self):
        user = self.request.user
        queryset = BorrowRecord.objects.all()
        if getattr(user, 'role', '') == 'READER':
            queryset = queryset.filter(reader=user)

        status_param = self.request.query_params.get('status')
        if status_param:
            queryset = queryset.filter(status=status_param)

        return queryset.order_by('-borrow_date')

    @action(detail=False, methods=['post'], url_path='out', permission_classes=[IsLibrarianOrAdmin])
    def checkout_book(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        record = serializer.save()
        return Response({
            "message": "Làm thủ tục mượn sách thành công!",
            "record_id": record.record_id
        }, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['put'], url_path='in', permission_classes=[IsLibrarianOrAdmin])
    def checkin_book(self, request, pk=None):
        record = self.get_object()
        serializer = self.get_serializer(record, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"message": "Làm thủ tục trả sách thành công!"}, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['post'], url_path='request_borrow', permission_classes=[IsReaderOnly])
    def request_borrow(self, request):
        serializer = self.get_serializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        record = serializer.save()

        return Response({
            "message": "Yêu cầu mượn sách thành công, chờ thủ thư duyệt.",
            "record_id": record.record_id
        }, status=status.HTTP_201_CREATED)

class ReservationViewSet(mixins.ListModelMixin,  # GET
                         mixins.CreateModelMixin,  # POST
                         mixins.UpdateModelMixin,  # PATCH
                         mixins.DestroyModelMixin,  # DELETE
                         viewsets.GenericViewSet):
    permission_classes = [IsOwnerOrLibrarianOrAdmin]
    http_method_names = ['get', 'post', 'patch', 'delete']

    def get_queryset(self):
        user = self.request.user
        queryset = Reservation.objects.select_related('book', 'reader').all()
        if getattr(user, 'role', '') == 'READER':
            queryset = queryset.filter(reader=user)
        return queryset.order_by('-reserve_date')
    # Trong backend/elibrary/views.py
#my sua
   # def get_queryset(self):
    #    user = self.request.user
     #   if not user.is_authenticated:
       #     return Reservation.objects.none()

        #if user.role in ['ADMIN', 'LIBRARIAN']:
        #    # Dùng reservation_id thay vì id để tránh FieldError
        #    return Reservation.objects.all().order_by('-reservation_id')
        
        # Reader chỉ thấy đơn của mình
       # return Reservation.objects.filter(reader=user).order_by('-reservation_id')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return CreateReservationSerializer
        if self.action == 'partial_update':
            return UpdateReservationSerializer
        return ReservationSerializer

    def get_permissions(self):
        if self.action in ['create', 'destroy']:
            return [IsAuthenticated(), IsReaderOnly(), IsOwnerOrLibrarianOrAdmin()]
        elif self.action == 'partial_update':
            return [IsAuthenticated(), IsLibrarianOrAdmin()]
        return [IsAuthenticated(), IsOwnerOrLibrarianOrAdmin()]

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if instance.status != 'PENDING':
            return Response(
                {"detail": "Chỉ có thể hủy đơn đang chờ xử lý."},
                status=status.HTTP_400_BAD_REQUEST
            )
        instance.delete()
        return Response({"message": "Đã hủy và xóa yêu cầu đặt trước."}, status=status.HTTP_204_NO_CONTENT)


# --- NHÓM 6: SYSTEM RULES ---
class BorrowRuleAPIView(generics.RetrieveUpdateAPIView):
    serializer_class = BorrowRuleSerializer
    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [IsAuthenticated()]
        return [IsAdminOnly()]

    def get_object(self):
        obj, _ = BorrowRule.objects.get_or_create(pk=1, defaults={
            'max_borrow_days': 14,
            'fine_per_day': 5000,
            'max_renew_times': 1,
            'max_renew_days': 7
        })
        return obj

class MostBorrowedAPIView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = MostBorrowedSerializer
    pagination_class = None
    def get_queryset(self):
        return (
            BorrowRecord.objects
            .annotate(book_title=F('book__title'))   # tạo alias book_title
            .values('book_title')                    # lấy alias đó
            .annotate(borrow_count=Count('record_id'))
            .order_by('-borrow_count')[:5]
        )

class OverdueBooksAPIView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = OverdueBookSerializer
    pagination_class = None

    def get_queryset(self):
        return (BorrowRecord.objects
        .filter(status='OVERDUE')[:5]
        .annotate(
            book_title=F('book__title'),
            reader_name=F('reader__full_name')
        )
        .values('book_title', 'reader_name', 'due_date'))

class CurrentBorrowedAPIView(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CurrentBorrowedSerializer
    pagination_class = None

    def get_queryset(self):
        return (BorrowRecord.objects
        .filter(status='BORROWED')
        .annotate(
            book_title=F('book__title'),
            reader_name=F('reader__full_name')
        )
        .values('book_title', 'reader_name', 'borrow_date'))
