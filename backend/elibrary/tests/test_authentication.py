import pytest
from elibrary.models import User
from elibrary.serializers import RegisterSerializer, UserProfileUpdateSerializer


# Sử dụng marker này để pytest biết cần kết nối Database của Django
@pytest.mark.django_db
class TestAuthLogic:

    @pytest.mark.parametrize('email, expected_msg', [
        ('test@gmail.com', 'Email này đã được sử dụng.'),
        ('invalid-email', 'Enter a valid email address.'),
        ('', 'This field may not be blank.'),
    ])
    def test_register_email_validation(self, email, expected_msg):

        User.objects.create_user(username="existed", email="test@gmail.com")

        data = {"username": "newuser", "email": email, "password": "Password123!"}
        serializer = RegisterSerializer(data=data)
        #ASSERT
        assert not serializer.is_valid()
        assert expected_msg in str(serializer.errors.get('email', ''))


    @pytest.mark.parametrize('phone', [
        '090A123',
        '12345',
        '090-123-45'
    ])
    def test_update_phone_invalid_format(self, phone):
        # ARRANGE & ACT
        serializer = UserProfileUpdateSerializer(data={'phone': phone})

        # ASSERT
        assert not serializer.is_valid()
        assert 'phone' in serializer.errors