import pytest
from unittest.mock import patch, MagicMock
from rest_framework.test import APIClient
from django.core.files.uploadedfile import SimpleUploadedFile
from django.contrib.auth import authenticate
from elibrary.models import User
from elibrary.serializers import RegisterSerializer, UserProfileUpdateSerializer, LoginSerializer, ChangePasswordSerializer
from PIL import Image, ImageDraw, ImageFont
import io, json
import base64
from oauth2_provider.models import Application
from django.urls import reverse

#pytest --cov=elibrary elibrary/tests/ --cov-report=term-missin
#pytest --cov=elibrary --cov-report=term-missing --cov-config=.coveragerc
def create_test_image():
    file = io.BytesIO()
    image = Image.new('RGB', (100, 100))
    image.save(file, 'JPEG')
    file.seek(0)
    return SimpleUploadedFile(
        'test.jpg',
        file.read(),
        content_type='image/jpeg'
    )

# Sử dụng marker này để pytest biết cần kết nối Database của Django
@pytest.mark.django_db
class TestRegisterSerializer:
    #TEST EMAIL REGISTER (3 INVALID)
    @pytest.mark.parametrize('email, expected_msg', [
        ('test@gmail.com', 'Email này đã được sử dụng.'),
        ('invalid-email', 'Enter a valid email address.'),
        ('', 'This field may not be blank.'),
    ])
    def test_invalid_email_registration(self, email, expected_msg):
        User.objects.create_user(username="existed", email="test@gmail.com")
        data = {"username": "newuser", "email": email, "password": "Password123!"}
        serializer = RegisterSerializer(data=data)
        #ASSERT
        assert not serializer.is_valid()
        assert expected_msg in str(serializer.errors.get('email', ''))
    #TEST USERNAME
    def test_duplicate_username(self):
        User.objects.create_user(username='existing', email='a@test.com', password='123')

        s = RegisterSerializer(data={
            'username': 'existing',
            'email': 'new@test.com',
            'password': 'Strong1!'
        })

        assert not s.is_valid()
        assert 'username' in s.errors
    #TEST PASSWORD
    def test_missing_password_is_invalid(self):
        s = RegisterSerializer(data={'username': 'u', 'email': 'u@test.com'})
        assert not s.is_valid()
        assert 'password' in s.errors



    # TEST ĐĂNG KÝ THÀNH CÔNG VỚI ROLE MẶC ĐỊNH READER
    def test_valid_registration_sets_reader_role(self):
        s = RegisterSerializer(data={
            'username': 'brand_new',
            'email': 'brand@test.com',
            'password': 'Strong1!'
        })

        assert s.is_valid(), s.errors
        user = s.save()

        assert user.role == 'READER'
        assert user.check_password('Strong1!')

class TestUserProfileValidation:
    @pytest.mark.parametrize('phone', [
        '090A123',
        '12345',
        '090-123-45',
        ''
    ])
    def test_invalid_phone(self, phone):
        s = UserProfileUpdateSerializer(
            data={'phone': phone},
            partial=True
        )

        assert not s.is_valid()
        assert 'phone' in s.errors
        assert len(s.errors) == 1 #phòng th pass giả

    @pytest.mark.parametrize('phone', [
        '0901234567',
        '09012345678',
    ])
    def test_valid_phone(self, phone):
        s = UserProfileUpdateSerializer(
            data={'phone': phone},
            partial=True
        )

        assert s.is_valid(), s.errors


@pytest.mark.django_db
class TestUserProfileUpdate:

    @patch('elibrary.serializers.upload')
    def test_avatar_upload_success(self, mock_upload, reader):
        mock_upload.return_value = {
            'secure_url': 'http://test.com/avatar.jpg'
        }

        file = create_test_image()

        s = UserProfileUpdateSerializer(
            instance=reader,
            data={'avatar': file},
            partial=True
        )

        assert s.is_valid(), s.errors
        assert s.validated_data['avatar'] == 'http://test.com/avatar.jpg'

    @patch('elibrary.serializers.upload')
    def test_avatar_without_instance(self, mock_upload):
        mock_upload.return_value = {'secure_url': 'x'}

        file = create_test_image()

        s = UserProfileUpdateSerializer(
            data={'avatar': file},
            partial=True
        )

        # Không crash là đủ
        try:
            s.is_valid()
        except Exception:
            pytest.fail("Serializer crashed when instance is None")

    @patch('elibrary.serializers.upload')
    def test_avatar_upload_fail(self, mock_upload, reader):
        mock_upload.side_effect = Exception("Upload failed")

        file = create_test_image()

        s = UserProfileUpdateSerializer(
            instance=reader,
            data={'avatar': file},
            partial=True
        )

        assert not s.is_valid()
        assert 'avatar' in s.errors

@pytest.mark.django_db
class TestLoginSerializer:

    def test_wrong_password_raises_error(self):
        User.objects.create_user(username='u', email='u@test.com', password='correct')
        s = LoginSerializer(data={'username': 'u', 'password': 'wrong'})
        assert not s.is_valid()
        assert 'Tên đăng nhập hoặc mật khẩu không chính xác.' in str(s.errors)

    # Test tài khoản bị khóa
    @patch('elibrary.serializers.authenticate')
    def test_inactive_user_raises_error(self, mock_auth):
        user = User.objects.create_user(
            username='locked',
            email='locked@test.com',
            password='Pass123!',
            is_active=False
        )

        mock_auth.return_value = user

        s = LoginSerializer(data={'username': 'locked', 'password': 'Pass123!'})

        assert not s.is_valid()
        assert 'Tài khoản của bạn đã bị khóa.' in str(s.errors)

    def test_login_user_not_exist(self):
        s = LoginSerializer(data={
            'username': 'not_exist',
            'password': 'whatever'
        })

        assert not s.is_valid()
        assert 'Tên đăng nhập hoặc mật khẩu không chính xác.' in str(s.errors)

    @patch('elibrary.serializers.authenticate')
    def test_valid_login_returns_user(self, mock_auth):
        user = User.objects.create_user(
            username='ok',
            email='ok@test.com',
            password='Pass123!'
        )

        mock_auth.return_value = user

        s = LoginSerializer(data={'username': 'ok', 'password': 'Pass123!'})

        assert s.is_valid(), s.errors
        assert s.validated_data['user'].username == 'ok'


@pytest.mark.django_db
class TestOAuth2:

    def setup_method(self):
        self.client = APIClient()

    def test_get_token(self):
        user = User.objects.create_user(
            username='me',
            email='me@test.com',
            password='Pass123!'
        )


        app = Application.objects.create(
            name="test",
            user=user,
            client_type=Application.CLIENT_PUBLIC,
            authorization_grant_type=Application.GRANT_PASSWORD,
        )

        res = self.client.post(
            '/o/token/',
            {
                'grant_type': 'password',
                'username': 'me',
                'password': 'Pass123!',
                'client_id': app.client_id,
            },
            format='multipart'
        )
        print(res.content)

        assert res.status_code == 200

        data = json.loads(res.content)

        assert 'access_token' in data

    def test_access_protected_api(self):
        user = User.objects.create_user(
            username='me',
            email='me@test.com',
            password='Pass123!'
        )

        from oauth2_provider.models import Application

        app = Application.objects.create(
            name="test",
            user=user,
            client_type=Application.CLIENT_PUBLIC,
            authorization_grant_type=Application.GRANT_PASSWORD,
        )

        res = self.client.post(
            '/o/token/',
            {
                'grant_type': 'password',
                'username': 'me',
                'password': 'Pass123!',
                'client_id': app.client_id,
            },
            format='multipart'
        )

        print(res.content)
        data = json.loads(res.content)
        token = data['access_token']

        self.client.credentials(
            HTTP_AUTHORIZATION=f'Bearer {token}'
        )

        res2 = self.client.get('/users/current-user/')

        assert res2.status_code == 200



@pytest.mark.django_db
class TestChangePassword:

    def test_wrong_old_password(self, reader):
        request = MagicMock()
        request.user = reader
        s = ChangePasswordSerializer(
            data={'old_password': 'wrong', 'new_password': 'NewPass!'},
            context={'request': request},
        )
        assert not s.is_valid()
        assert 'old_password' in s.errors

    # pass mới <3 ký tự
    def test_new_password_too_short(self, reader):
        request = MagicMock()
        request.user = reader
        s = ChangePasswordSerializer(
            data={'old_password': 'Pass123!', 'new_password': 'ab'},
            context={'request': request},
        )
        assert not s.is_valid()
        assert 'new_password' in s.errors

    def test_valid_change_password(self, reader):
        request = MagicMock()
        request.user = reader
        s = ChangePasswordSerializer(
            data={'old_password': 'Pass123!', 'new_password': 'NewPass!'},
            context={'request': request},
        )
        assert s.is_valid(), s.errors
        s.save()
        reader.refresh_from_db()
        assert reader.check_password('NewPass!')

    def test_password_not_changed_if_invalid(self, reader):
        old_password_hash = reader.password

        request = MagicMock()
        request.user = reader

        s = ChangePasswordSerializer(
            data={'old_password': 'wrong', 'new_password': 'NewPass!'},
            context={'request': request},
        )

        assert not s.is_valid()

        reader.refresh_from_db()
        assert reader.password == old_password_hash

    def test_change_password_api_flow(self, api_client, reader):
        #1. ViewSet nhận diện đúng action 'change_password' (Dòng 51-52 views.py)
        #2. ChangePasswordSerializer thực hiện đổi pass thành công.

        # Thực hiện login cho client
        api_client.force_authenticate(user=reader)

        url = reverse('user-change-password')
        data = {
            'old_password': 'Pass123!',
            'new_password': 'NewSecurePass123!'
        }

        response = api_client.patch(url, data)

        assert response.status_code == 200
        reader.refresh_from_db()
        assert reader.check_password('NewSecurePass123!')

@pytest.mark.django_db
class TestCurrentUserAPI:

    def setup_method(self):
        self.client = APIClient()

    # Chưa xác thực
    def test_unauthenticated_returns_401(self):
        res = self.client.get('/users/current-user/')
        assert res.status_code == 401

    # Đã xác thực
    def test_authenticated_returns_user_data(self, reader):
        self.client.force_authenticate(user=reader)

        res = self.client.get('/users/current-user/')
        assert res.status_code == 200
        assert res.data['username'] == reader.username

    def test_current_user_patch_api(self, api_client, reader):
        # Kích hoạt nhánh UserProfileUpdateSerializer (Dòng 47-49 cua views)
        # Login
        api_client.force_authenticate(user=reader)
        # Lấy URL
        url = reverse('user-current-user')
        # Gửi request PATCH
        data = {'full_name': 'New Name Test', 'phone': '0987654321'}
        response = api_client.patch(url, data)

        assert response.status_code == 200
        assert response.data['full_name'] == 'New Name Test'

        # Kiểm tra DB xem đã lưu chưa
        reader.refresh_from_db()
        assert reader.full_name == 'New Name Test'