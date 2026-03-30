from django.db import models
from django.contrib.auth.models import AbstractUser
from cloudinary.models import CloudinaryField
from django.conf import settings


class User(AbstractUser):
    class Role(models.TextChoices):
        READER = 'READER', 'Reader'
        LIBRARIAN = 'LIBRARIAN', 'Librarian'
        ADMIN = 'ADMIN', 'Admin'

    user_id = models.AutoField(primary_key=True)
    email = models.EmailField(unique=True, max_length=100)
    full_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, blank=True, null=True)
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.READER)
    address = models.CharField(max_length=255, blank=True, null=True)
    avatar = CloudinaryField('avatar', blank=True, null=True)

    def __str__(self):
        return f"{self.username} - {self.role}"


class Category(models.Model):
    category_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name


class Author(models.Model):
    author_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    bio = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name


class Publisher(models.Model):
    publisher_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    address = models.CharField(max_length=255, blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True, null=True)

    def __str__(self):
        return self.name


class Book(models.Model):
    book_id = models.AutoField(primary_key=True)
    title = models.CharField(max_length=255)
    isbn = models.CharField(max_length=20, unique=True, blank=True, null=True)
    published_year = models.IntegerField(blank=True, null=True)
    total_quantity = models.IntegerField(default=1)
    avail_quantity = models.IntegerField()
    book_cover = CloudinaryField('book_cover', blank=True, null=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='books')
    publisher = models.ForeignKey(Publisher, on_delete=models.SET_NULL, null=True, related_name='books')

    authors = models.ManyToManyField(Author, related_name='books', db_table='BOOK_AUTHOR')

    def __str__(self):
        return self.title


class BorrowRecord(models.Model):
    class RecordStatus(models.TextChoices):
        BORROWED = 'BORROWED', 'Borrowed'
        RETURNED = 'RETURNED', 'Returned'
        OVERDUE = 'OVERDUE', 'Overdue'

    record_id = models.AutoField(primary_key=True)
    reader = models.ForeignKey(User, on_delete=models.CASCADE, related_name='borrowed_records')
    librarian = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='managed_records')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='borrow_records')
    borrow_date = models.DateTimeField()
    due_date = models.DateTimeField()
    return_date = models.DateTimeField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=RecordStatus.choices, default=RecordStatus.BORROWED)

    def __str__(self):
        return f"Record {self.record_id}: {self.reader.username} - {self.book.title}"


class Reservation(models.Model):
    class ReserveStatus(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        FULFILLED = 'FULFILLED', 'Fulfilled'
        CANCELED = 'CANCELED', 'Canceled'

    reservation_id = models.AutoField(primary_key=True)
    reader = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reservations')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='reservations')
    reserve_date = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=ReserveStatus.choices, default=ReserveStatus.PENDING)

    def __str__(self):
        return f"Reservation {self.reservation_id}: {self.reader.username} - {self.book.title}"


class FineReceipt(models.Model):
    class FineStatus(models.TextChoices):
        UNPAID = 'UNPAID', 'Unpaid'
        PAID = 'PAID', 'Paid'

    fine_id = models.AutoField(primary_key=True)

    record = models.OneToOneField(BorrowRecord, on_delete=models.CASCADE, related_name='fine_receipt')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    reason = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=FineStatus.choices, default=FineStatus.UNPAID)

    def __str__(self):
        return f"Fine {self.fine_id} - {self.amount} ({self.status})"

class BorrowRule(models.Model):
    rule_id = models.AutoField(primary_key=True)
    admin = models.OneToOneField(
        settings.AUTH_USER_MODEL,  # tham chiếu tới bảng Admin/User
        on_delete=models.CASCADE,
        unique=True
    )
    max_borrow_days = models.IntegerField(null=False)
    fine_per_day = models.DecimalField(max_digits=10, decimal_places=2)
    max_renew_times = models.IntegerField(null=False)
    max_renew_days = models.IntegerField(null=False)

    def __str__(self):
        return f"BorrowRule #{self.rule_id} - Admin {self.admin.username}"


