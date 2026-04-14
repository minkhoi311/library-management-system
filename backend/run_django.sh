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

# 4. Chèn dữ liệu mẫu qua file seed.py
echo "=== Chèn dữ liệu mẫu thư viện ==="

# 5. Chạy Server
echo "=== Khởi động Server ==="
python manage.py runserver