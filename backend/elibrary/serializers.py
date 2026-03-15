from django.core.serializers import serialize
from rest_framework.serializers import ModelSerializer
from backend.elibrary.models import Category

class CategorySerializer(ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

