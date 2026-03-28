from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import (
    User, Category, Author, Publisher, Book,
    BorrowRecord, Reservation, FineReceipt, BorrowRule
)

#################
class LibraryAppAdminSite(admin.AdminSite):
    site_header = 'Hệ thống thư viện trực tuyến'

admin_site = LibraryAppAdminSite(name='admin')


# 1. Tùy chỉnh Admin cho User (Vì kế thừa AbstractUser nên phải dùng UserAdmin)
@admin.register(User)
class CustomUserAdmin(UserAdmin):
    # Các cột hiển thị trên bảng danh sách
    list_display = ('username', 'email', 'full_name', 'role', 'is_active')

    # Bộ lọc bên phải
    list_filter = ('role', 'is_active', 'is_staff')

    # Thanh tìm kiếm
    search_fields = ('username', 'email', 'full_name', 'phone')

    # Thêm các field custom (full_name, phone, role) vào màn hình chỉnh sửa chi tiết
    fieldsets = UserAdmin.fieldsets + (
        ('Thông tin bổ sung', {'fields': ('full_name', 'phone', 'role')}),
    )


# 2. Tùy chỉnh Admin cho Category
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('category_id', 'name', 'description')
    search_fields = ('name',)
    ordering = ('category_id',)


# 3. Tùy chỉnh Admin cho Author
@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ('author_id', 'name')
    search_fields = ('name',)


# 4. Tùy chỉnh Admin cho Publisher
@admin.register(Publisher)
class PublisherAdmin(admin.ModelAdmin):
    list_display = ('publisher_id', 'name', 'phone', 'address')
    search_fields = ('name', 'phone')


# 5. Tùy chỉnh Admin cho Book
@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('book_id', 'title', 'category', 'publisher', 'avail_quantity', 'total_quantity')
    list_filter = ('category', 'publisher')
    search_fields = ('title', 'isbn')

    # Cực kỳ hữu ích cho trường ManyToMany (authors) -> Hiển thị 2 khung chọn qua lại rất trực quan
    filter_horizontal = ('authors',)


# 6. Tùy chỉnh Admin cho BorrowRecord (Phiếu mượn/trả)
@admin.register(BorrowRecord)
class BorrowRecordAdmin(admin.ModelAdmin):
    list_display = ('record_id', 'reader', 'book', 'borrow_date', 'due_date', 'status')
    list_filter = ('status', 'borrow_date', 'due_date')

    # Cho phép tìm kiếm theo tên độc giả hoặc tên sách
    search_fields = ('reader__username', 'reader__full_name', 'book__title')

    # Các trường chỉ đọc, không cho sửa tay để đảm bảo tính toàn vẹn dữ liệu
    readonly_fields = ('borrow_date',)


# 7. Tùy chỉnh Admin cho Reservation (Phiếu đặt trước)
@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ('reservation_id', 'reader', 'book', 'reserve_date', 'status')
    list_filter = ('status', 'reserve_date')
    search_fields = ('reader__username', 'book__title')


@admin.register(BorrowRule)
class BorrowRuleAdmin(admin.ModelAdmin):
    list_display = (
        "rule_id",
        "admin",
        "max_borrow_days",
        "fine_per_day",
        "max_renew_times",
        "max_renew_days",
    )
    search_fields = ("admin__username",)
    list_filter = ("max_borrow_days", "max_renew_times")