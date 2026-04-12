# backend/elibrary/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (CategoryViewSet, BookViewSet, BorrowRecordViewSet,
                    BorrowRuleViewSet, LoginAPIView, RegisterAPIView, UserProfileUpdateAPIView,
                    BorrowedBooksListAPIView, MostBorrowedAPIView, CurrentBorrowedAPIView, OverdueBooksAPIView)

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
    path('api/login/', LoginAPIView.as_view(), name='api_login'),
    path('api/register/', RegisterAPIView.as_view(), name='api_register'),
    path('api/profile/update/', UserProfileUpdateAPIView.as_view(), name='api_profile_update'),
    path('api/borrowed-books/', BorrowedBooksListAPIView.as_view(), name='api_borrowed_books'),
    path('api/reports/most-borrowed/', MostBorrowedAPIView.as_view()),
    path('api/reports/overdue/', OverdueBooksAPIView.as_view()),
    path('api/reports/current-borrowed/', CurrentBorrowedAPIView.as_view()),
]