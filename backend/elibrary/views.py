# backend/elibrary/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Category, Book, BorrowRecord, BorrowRule
from .serializers import CategorySerializer, BookSerializer, BorrowRecordSerializer, BorrowRuleSerializer

# --- NHÓM 2: CATALOG API (Quản lý Sách & Danh mục) ---

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    # API tự động có: GET /categories, POST /categories, PUT /categories/{id}, v.v.

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

    # Lọc sách theo tính năng tìm kiếm (Ví dụ: GET /api/books/?title=abc)
    def get_queryset(self):
        queryset = Book.objects.all()
        title = self.request.query_params.get('title', None)
        if title is not None:
            queryset = queryset.filter(title__icontains=title)
        return queryset


# --- NHÓM 3: CIRCULATION API (Mượn/Trả Sách) ---

class BorrowRecordViewSet(viewsets.ModelViewSet):
    queryset = BorrowRecord.objects.all()
    serializer_class = BorrowRecordSerializer

    # Custom Endpoint: POST /api/borrow-records/out
    @action(detail=False, methods=['post'], url_path='out')
    def checkout_book(self, request):
        # TODO: Viết logic kiểm tra sách còn không, tạo BorrowRecord, trừ avail_quantity
        return Response({"message": "Làm thủ tục mượn sách thành công!"}, status=status.HTTP_200_OK)

    # Custom Endpoint: PUT /api/borrow-records/in
    @action(detail=False, methods=['put'], url_path='in')
    def checkin_book(self, request):
        # TODO: Viết logic cập nhật trạng thái trả sách, tính phí phạt nếu trễ hạn
        return Response({"message": "Làm thủ tục trả sách thành công!"}, status=status.HTTP_200_OK)

class BorrowRuleViewSet(viewsets.ModelViewSet):
    queryset = BorrowRule.objects.all()
    serializer_class = BorrowRuleSerializer

    def perform_create(self, serializer):
        # Gắn admin hiện tại vào BorrowRule khi tạo mới
        serializer.save(admin=self.request.user)