#!/bin/bash
# Yêu cầu: lưu file với line endings LF (Unix), mã hoá UTF-8

echo "=== Cài đặt thư viện ==="
pip install -r requirements.txt

echo "=== Migrate DB ==="
python manage.py migrate

echo "=== Tạo superuser ==="
export DJANGO_SUPERUSER_USERNAME=admin
export DJANGO_SUPERUSER_EMAIL=admin@example.com
export DJANGO_SUPERUSER_PASSWORD=Admin@123
python manage.py createsuperuser --no-input || echo "SuperUser đã tồn tại!"

echo "=== Import dữ liệu mẫu ==="
python manage.py shell < import_data.py

echo "=== Chạy server ==="
python manage.py runserver