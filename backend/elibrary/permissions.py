# backend/elibrary/permissions.py
from rest_framework import permissions


class IsLibrarianOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser or user.is_staff:
            return True
        return getattr(user, "role", None) in ("LIBRARIAN", "ADMIN")


class IsAdminOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser or user.is_staff:
            return True
        return getattr(user, "role", None) == "ADMIN"


class IsOwnerOrLibrarianOrAdmin(permissions.BasePermission):
    """
    GET  → ai cũng xem được (nếu đã đăng nhập).
    PUT/PATCH/DELETE → chính chủ, LIBRARIAN, hoặc ADMIN.
    Dùng cho BorrowRecord, Reservation, FineReceipt.
    """

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        user = request.user

        # Quyền đọc: ai đăng nhập cũng được
        if request.method in permissions.SAFE_METHODS:
            return True

        # Staff Django bypass tất cả
        if user.is_superuser or user.is_staff:
            return True

        # LIBRARIAN và ADMIN được toàn quyền
        if getattr(user, "role", None) in ("LIBRARIAN", "ADMIN"):
            return True

        # READER chỉ được thao tác trên record của chính mình
        # Hỗ trợ cả BorrowRecord (reader) và Reservation (reader)
        owner = getattr(obj, "reader", None)
        return owner == user


class IsReaderOnly(permissions.BasePermission):
    """Chỉ READER mới được thực hiện (VD: tạo đơn mượn online)."""
    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        return getattr(user, "role", None) == "READER"