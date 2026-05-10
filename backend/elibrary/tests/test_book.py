import pytest
from django.urls import reverse

#test lọc theo title và category bo sung cho 99-107 cua views.py
@pytest.mark.django_db
def test_filter_book_by_title_and_category(api_client, available_book):
    url = reverse('book-list')

    # Test lọc theo tiêu đề (Dòng 104-105 views.py)
    response = api_client.get(url, {'title': available_book.title})
    assert response.status_code == 200
    assert len(response.data['results']) > 0

    # Test lọc theo category (Dòng 106-107 views.py)
    response = api_client.get(url, {'category': available_book.category.pk})
    assert response.status_code == 200