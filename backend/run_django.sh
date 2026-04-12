#!/bin/bash
export PYTHONIOENCODING=utf8
export PYTHONUTF8=1
# 1. Cài đặt thư viện
echo "=== Cài đặt thư viện ==="
pip install -r requirements.txt

# 2. Migration
echo "=== Thực thi migrate cơ sở dữ liệu ==="
python manage.py makemigrations
python manage.py migrate

# 3. Tạo Admin
echo "=== Tạo superuser (admin/Admin@123) ==="
export DJANGO_SUPERUSER_USERNAME=admin
export DJANGO_SUPERUSER_EMAIL=admin@example.com
export DJANGO_SUPERUSER_PASSWORD=admin@123
python manage.py createsuperuser --no-input || echo "SuperUser đã tồn tại!"

# 4. Chèn dữ liệu mẫu qua file seed.py
echo "=== Chèn dữ liệu mẫu thư viện ==="
python seed.py

# 5. Chạy Server
echo "=== Khởi động Server ==="
python manage.py runserver