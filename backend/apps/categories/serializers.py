from rest_framework import serializers
from .models import Category


class CategorySerializer(serializers.ModelSerializer):
    items_count = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ('id', 'name', 'slug', 'description', 'image', 'image_url', 'display_order', 'is_active', 'items_count', 'created_at')

    def get_items_count(self, obj):
        return obj.food_items.filter(is_available=True).count()

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
