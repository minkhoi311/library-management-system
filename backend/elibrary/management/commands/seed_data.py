import random
from datetime import timedelta
from django.core.management.base import BaseCommand
from django.contrib.auth.hashers import make_password
from django.utils import timezone
from faker import Faker
from elibrary.models import User, Category, Author, Publisher, Book, BorrowRecord, BorrowRule, FineReceipt


class Command(BaseCommand):
    help = 'Khởi tạo Database khổng lồ cho Thư viện bằng Faker'

    def handle(self, *args, **kwargs):
        # Khởi tạo Faker với ngôn ngữ Tiếng Việt
        fake = Faker(['vi_VN'])
        self.stdout.write("Đang dọn dẹp dữ liệu cũ...")

        # Xóa dữ liệu cũ để tránh trùng lặp khi chạy nhiều lần (Tùy chọn)
        # User.objects.exclude(is_superuser=True).delete()
        # Category.objects.all().delete()
        # Author.objects.all().delete()

        self.stdout.write("Bắt đầu khởi tạo dữ liệu lớn. Vui lòng đợi trong giây lát...")
        common_password = make_password('123456')

        # --- 1. TẠO TÀI KHOẢN CỐ ĐỊNH (Để bạn test) ---
        admin, _ = User.objects.get_or_create(username='admin',
                                              defaults={'email': 'admin@lib.com', 'password': common_password,
                                                        'full_name': 'Super Admin', 'role': User.Role.ADMIN,
                                                        'is_staff': True, 'is_superuser': True})
        lib1, _ = User.objects.get_or_create(username='thuthu01',
                                             defaults={'email': 'lib1@lib.com', 'password': common_password,
                                                       'full_name': 'Thủ thư Trưởng', 'role': User.Role.LIBRARIAN,
                                                       'is_staff': True})
        lib2, _ = User.objects.get_or_create(username='thuthu02',
                                             defaults={'email': 'lib2@lib.com', 'password': common_password,
                                                       'full_name': 'Thủ thư Phụ', 'role': User.Role.LIBRARIAN,
                                                       'is_staff': True})

        # Tạo Borrow Rule mặc định cho hệ thống
        BorrowRule.objects.get_or_create(admin=admin,
                                         defaults={'max_borrow_days': 14, 'fine_per_day': 5000.00, 'max_renew_times': 2,
                                                   'max_renew_days': 7})

        # --- 2. TẠO ĐỘC GIẢ (50 người) ---
        self.stdout.write("Đang tạo 50 Độc giả...")
        readers = []
        for i in range(50):
            reader, created = User.objects.get_or_create(
                username=f'docgia_{i + 1}',
                defaults={
                    'email': fake.unique.email(),
                    'password': common_password,
                    'full_name': fake.name(),
                    'phone': fake.phone_number(),
                    'role': User.Role.READER
                }
            )
            readers.append(reader)

        # --- 3. TẠO DANH MỤC (10 Danh mục cố định cho chuẩn xác) ---
        self.stdout.write("Đang tạo Danh mục, Tác giả, NXB...")
        categories_data = ['Công nghệ thông tin', 'Văn học Tiếng Việt', 'Văn học Nước Ngoài', 'Kinh tế - Khởi nghiệp',
                           'Tâm lý học', 'Khoa học Viễn tưởng', 'Lịch sử', 'Kỹ năng sống', 'Y học - Sức khỏe',
                           'Ngoại ngữ']
        categories = [Category.objects.get_or_create(name=cat, defaults={'description': fake.text(max_nb_chars=100)})[0]
                      for cat in categories_data]

        # --- 4. TẠO TÁC GIẢ & NHÀ XUẤT BẢN ---
        authors = [Author.objects.get_or_create(name=fake.name(), defaults={'bio': fake.text(max_nb_chars=200)})[0] for
                   _ in range(30)]
        publishers = [Publisher.objects.get_or_create(name=fake.company(), defaults={'address': fake.address(),
                                                                                     'phone': fake.phone_number()})[0]
                      for _ in range(15)]

        # --- 5. TẠO SÁCH (100 Cuốn) ---
        self.stdout.write("Đang tạo 100 Cuốn sách...")
        books = []
        for i in range(100):
            total_qty = random.randint(2, 10)  # Mỗi sách có từ 2-10 cuốn
            book, created = Book.objects.get_or_create(
                isbn=fake.unique.isbn13().replace("-", ""),
                defaults={
                    'title': fake.sentence(nb_words=5).replace(".", ""),
                    'published_year': random.randint(1990, 2026),
                    'total_quantity': total_qty,
                    'avail_quantity': total_qty,  # Lúc mới nhập về là còn nguyên
                    'category': random.choice(categories),
                    'publisher': random.choice(publishers)
                }
            )
            if created:
                # Mỗi sách có 1 đến 2 tác giả
                book.authors.set(random.sample(authors, k=random.randint(1, 2)))
            books.append(book)

        # --- 6. TẠO PHIẾU MƯỢN TRẢ & PHÍ PHẠT (Mô phỏng 60 giao dịch) ---
        self.stdout.write("Đang giả lập 60 giao dịch mượn/trả sách...")
        librarians = [lib1, lib2]
        now = timezone.now()

        for _ in range(60):
            reader = random.choice(readers)
            book = random.choice(books)
            librarian = random.choice(librarians)

            # Chọn ngẫu nhiên ngày mượn trong vòng 30 ngày qua
            borrow_date = now - timedelta(days=random.randint(1, 30))
            due_date = borrow_date + timedelta(days=14)

            # Giả lập 3 trường hợp: Đang mượn, Đã trả đúng hạn, Đã trả trễ hạn
            status_choice = random.choice([
                BorrowRecord.RecordStatus.BORROWED,
                BorrowRecord.RecordStatus.RETURNED,
                BorrowRecord.RecordStatus.OVERDUE
            ])

            record = BorrowRecord.objects.create(
                reader=reader, librarian=librarian, book=book,
                borrow_date=borrow_date, due_date=due_date, status=status_choice
            )

            # Giảm số lượng sách hiện có trên kệ nếu sách đang bị mượn hoặc quá hạn (chưa trả)
            if status_choice in [BorrowRecord.RecordStatus.BORROWED, BorrowRecord.RecordStatus.OVERDUE]:
                if book.avail_quantity > 0:
                    book.avail_quantity -= 1
                    book.save()

            # Xử lý ngày trả và phí phạt nếu đã trả sách
            if status_choice == BorrowRecord.RecordStatus.RETURNED:
                # Đã trả: Trả trong khoảng từ ngày mượn đến ngày hạn
                record.return_date = borrow_date + timedelta(days=random.randint(1, 14))
                record.save()

            elif status_choice == BorrowRecord.RecordStatus.OVERDUE:
                # Quá hạn và chưa trả: Tạo biên lai phạt
                days_late = (now - due_date).days
                if days_late > 0:
                    fine_amount = days_late * 5000.00
                    FineReceipt.objects.create(
                        record=record,
                        amount=fine_amount,
                        reason=f"Trễ hạn {days_late} ngày",
                        status=random.choice([FineReceipt.FineStatus.UNPAID, FineReceipt.FineStatus.PAID])
                    )

        self.stdout.write(self.style.SUCCESS("ĐÃ HOÀN TẤT TẠO DATABASE KHỔNG LỒ!"))
        self.stdout.write(self.style.WARNING("--- Thông tin đăng nhập (Mật khẩu: 123456) ---"))
        self.stdout.write("1. Admin   : admin")
        self.stdout.write("2. Thủ thư : thuthu01 / thuthu02")
        self.stdout.write("3. Độc giả : docgia_1 -> docgia_50")