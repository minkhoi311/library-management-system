# backend/elibrary/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, BookViewSet, BorrowRecordViewSet, BorrowRuleViewSet

# Khởi tạo Router
router = DefaultRouter()

# Đăng ký các ViewSet với các route tương ứng
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'books', BookViewSet, basename='book')
router.register(r'borrow-records', BorrowRecordViewSet, basename='borrow-record')
router.register(r'borrow-rules', BorrowRuleViewSet, basename='borrow-rule')


urlpatterns = [
    # Gộp toàn bộ API vào endpoint /api/
    path('api/', include(router.urls)),
]