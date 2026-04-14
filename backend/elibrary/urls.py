# backend/elibrary/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    UserViewSet,
    CategoryViewSet,
    BookViewSet,
    BorrowRecordViewSet,
    BorrowRuleAPIView, ReservationViewSet, MostBorrowedAPIView, OverdueBooksAPIView, CurrentBorrowedAPIView,
    RegisterAPIView
)

# Khởi tạo Router cho các ViewSet (Tự động sinh ra các endpoint)
router = DefaultRouter()

# Đăng ký các endpoints
router.register(r'users', UserViewSet, basename='user')
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'books', BookViewSet, basename='book')
router.register(r'borrow-records', BorrowRecordViewSet, basename='borrow-record')
router.register(r'reservations', ReservationViewSet, basename='reservation')

urlpatterns = [

    # Gộp toàn bộ API từ Router
    path('auth/register/', RegisterAPIView.as_view(), name='register'),
    path('', include(router.urls)),

    # Nhóm 6: System Rules (Duy nhất không nằm trong Router)
    path('rules/', BorrowRuleAPIView.as_view(), name='api_rules'),

    path('api/reports/most-borrowed/', MostBorrowedAPIView.as_view()),
    path('api/reports/overdue/', OverdueBooksAPIView.as_view()),
    path('api/reports/current-borrowed/', CurrentBorrowedAPIView.as_view()),

]