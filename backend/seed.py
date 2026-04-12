import os
import django
from datetime import timedelta
from django.utils import timezone

# 1. Cau hinh moi truong Django
# Luu y: Thay 'your_project_name' bang ten folder chua file settings.py cua ban
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'elibraryapi.settings')
django.setup()

from elibrary.models import User, Category, Author, Publisher, Book, BorrowRule, BorrowRecord

def run_seed():
    print("--- Dang khoi tao du lieu mau... ---")

    # 1. Quy dinh muon (Borrow Rule)
    rule, _ = BorrowRule.objects.get_or_create(
        rule_id=1,
        defaults={'max_borrow_days': 14, 'fine_per_day': 10000, 'max_renew_times': 2, 'max_renew_days': 7}
    )

    # 2. Tao The loai
    c1, _ = Category.objects.get_or_create(name='Cong nghe thong tin', defaults={'description': 'Lap trinh, AI, Web'})
    c2, _ = Category.objects.get_or_create(name='Van hoc', defaults={'description': 'Tieu thuyet, Tho'})
    c3, _ = Category.objects.get_or_create(name='Kinh te', defaults={'description': 'Tai chinh, Quan tri'})

    # 3. Tao Tac gia
    a1, _ = Author.objects.get_or_create(name='Robert C. Martin', defaults={'bio': 'Uncle Bob - Tac gia Clean Code'})
    a2, _ = Author.objects.get_or_create(name='Nam Cao', defaults={'bio': 'Nha van hien thuc xuat sac'})

    # 4. Tao Nha xuat ban
    p1, _ = Publisher.objects.get_or_create(name='NXB Giao duc', defaults={'address': 'Ha Noi', 'phone': '0123456789'})
    p2, _ = Publisher.objects.get_or_create(name='NXB Tre', defaults={'address': 'TP.HCM', 'phone': '0987654321'})

    # 5. Tao Sach
    b1, created1 = Book.objects.get_or_create(
        title='Clean Code',
        defaults={
            'isbn': '978-0132350884',
            'published_year': 2008,
            'total_quantity': 10,
            'avail_quantity': 10,
            'category': c1,
            'publisher': p1
        }
    )
    if created1: b1.authors.add(a1)

    b2, created2 = Book.objects.get_or_create(
        title='Chi Pheo',
        defaults={
            'isbn': 'VN-123456',
            'published_year': 1941,
            'total_quantity': 5,
            'avail_quantity': 5,
            'category': c2,
            'publisher': p2
        }
    )
    if created2: b2.authors.add(a2)

    # 6. Nguoi dung
    librarian, _ = User.objects.get_or_create(
        username='thuthu01',
        defaults={'email': 'staff@lib.com', 'full_name': 'Nguyen Thu Thu', 'role': 'LIBRARIAN', 'is_staff': True}
    )

    reader1, _ = User.objects.get_or_create(
        username='reader_teo',
        defaults={'email': 'teo@gmail.com', 'full_name': 'Nguyen Van Teo', 'role': 'READER'}
    )

    reader2, _ = User.objects.get_or_create(
        username='reader_ti',
        defaults={'email': 'ti@gmail.com', 'full_name': 'Tran Thi Ti', 'role': 'READER'}
    )

    # 7. Ban ghi muon tra
    now = timezone.now()

    # Record 1: Da tra
    BorrowRecord.objects.get_or_create(
        reader=reader1,
        book=b1,
        borrow_date=now - timedelta(days=20),
        defaults={
            'due_date': now - timedelta(days=6),
            'return_date': now - timedelta(days=5),
            'status': 'RETURNED',
            'librarian': librarian
        }
    )

    # Record 2: Dang muon
    BorrowRecord.objects.get_or_create(
        reader=reader2,
        book=b1,
        borrow_date=now - timedelta(days=3),
        defaults={
            'due_date': now + timedelta(days=11),
            'status': 'BORROWED',
            'librarian': librarian
        }
    )

    # Record 3: Qua han
    BorrowRecord.objects.get_or_create(
        reader=reader1,
        book=b2,
        borrow_date=now - timedelta(days=30),
        defaults={
            'due_date': now - timedelta(days=16),
            'status': 'OVERDUE',
            'librarian': librarian
        }
    )

    print("--- Da do du lieu mau thanh cong! ---")

if __name__ == '__main__':
    run_seed()