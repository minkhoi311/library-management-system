import pytest
from rest_framework.test import APIClient
from django.contrib.auth import get_user_model

User = get_user_model()


@pytest.mark.django_db
class TestCatalogFull:

    def setup_method(self):
        self.client = APIClient()

    # ══════════════════════════════════════════════════════════════════
    # NHÓM 1: CATEGORY (THỂ LOẠI)
    # ══════════════════════════════════════════════════════════════════

    def test_list_categories(self):
        """[CAT-01] Kiểm tra xem danh sách thể loại"""
        res = self.client.get('/categories/')
        assert res.status_code == 200

    def test_create_category_permission(self, reader, admin_user):
        """[CAT-02] Kiểm tra phân quyền tạo thể loại"""
        # Reader không được tạo
        self.client.force_authenticate(user=reader)
        res = self.client.post('/categories/', {'name': 'Kinh dị'})
        assert res.status_code == 403

        # Admin được tạo
        self.client.force_authenticate(user=admin_user)
        res = self.client.post('/categories/', {'name': 'Trinh thám'})
        assert res.status_code == 201

    def test_create_category_invalid_data(self, admin_user):
        """[CAT-03] Test tạo thể loại với dữ liệu trống (Negative)"""
        self.client.force_authenticate(user=admin_user)
        res = self.client.post('/categories/', {'name': ''})
        assert res.status_code == 400

    # ══════════════════════════════════════════════════════════════════
    # NHÓM 2: BOOK (SÁCH) - TÌM KIẾM & LỌC
    # ══════════════════════════════════════════════════════════════════

    def test_list_books_public(self):
        """[BOOK-01] Ai cũng có thể xem danh sách sách"""
        res = self.client.get('/books/')
        assert res.status_code == 200

    def test_search_book_by_title(self, available_book):
        """[BOOK-02] Tìm kiếm theo tiêu đề (Không phân biệt hoa thường)"""
        keyword = available_book.title[:3].lower()
        res = self.client.get(f'/books/?title={keyword}')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        assert any(keyword in item['title'].lower() for item in data)

    def test_filter_book_by_category(self, available_book, category):
        """[BOOK-03] Lọc sách theo Category ID (Fix KeyError 'id')"""
        res = self.client.get(f'/books/?category={category.pk}')
        assert res.status_code == 200
        data = res.data.get('results', res.data)
        # Sử dụng .get('id') an toàn để không bị crash nếu thiếu trường
        book_ids = [item.get('id') for item in data]
        assert available_book.pk in book_ids

    def test_filter_wrong_category(self):
        """[BOOK-04] Lọc category không tồn tại -> Danh sách rỗng"""
        res = self.client.get('/books/?category=99999')
        data = res.data.get('results', res.data)
        assert len(data) == 0

    # ══════════════════════════════════════════════════════════════════
    # NHÓM 3: LOGIC DỮ LIỆU & CHI TIẾT (QA SPECIAL)
    # ══════════════════════════════════════════════════════════════════

    def test_book_detail_data_integrity(self, available_book):
        """[QA-01] Kiểm tra tính toàn vẹn dữ liệu trong Serializer"""
        res = self.client.get(f'/books/{available_book.pk}/')
        assert res.status_code == 200
        # Bắt buộc phải có các trường quan trọng cho nghiệp vụ mượn/trả
        assert 'avail_quantity' in res.data
        assert 'total_quantity' in res.data
        assert 'book_cover' in res.data
        assert 'category_name' in res.data

    def test_authors_display_logic(self, available_book):
        """[QA-02] Test logic hiển thị Tác giả (to_representation)"""
        res = self.client.get(f'/books/{available_book.pk}/')

        # Nếu sách không có tác giả, Backend phải trả về 'Đang cập nhật'
        if not available_book.authors.exists():
            assert res.data['authors'] == 'Đang cập nhật'
        else:
            assert isinstance(res.data['authors'], list)

    def test_inventory_logic_validation(self, admin_user, category, publisher):
        """[QA-03] Chặn tạo sách có số lượng âm (Negative Testing)[cite: 2]"""
        self.client.force_authenticate(user=admin_user)
        payload = {
            'title': 'Sách âm kho',
            'category': category.pk,
            'publisher': publisher.pk,
            'total_quantity': -5,
            'avail_quantity': -5
        }
        res = self.client.post('/books/', payload, format='json')
        # Lỗi 400 là đúng, nếu ra 201 là Backend đang bị Bug[cite: 2]
        assert res.status_code == 400

    def test_book_pagination_structure(self):
        """[QA-04] Kiểm tra cấu trúc phân trang"""
        res = self.client.get('/books/')
        # Nếu có phân trang, dữ liệu phải có key 'count', 'next', 'previous'
        if isinstance(res.data, dict) and 'results' in res.data:
            assert 'count' in res.data
            assert isinstance(res.data['results'], list)

    def test_update_book_permission(self, reader, available_book):
        """[QA-05] Reader không được phép sửa thông tin sách"""
        self.client.force_authenticate(user=reader)
        res = self.client.patch(f'/books/{available_book.pk}/', {'title': 'Tên mới'})
        assert res.status_code == 403