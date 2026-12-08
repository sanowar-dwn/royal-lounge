from rest_framework import serializers
from .models import FoodItem
from apps.categories.serializers import CategorySerializer


class FoodItemSerializer(serializers.ModelSerializer):
    category_details = CategorySerializer(source='category', read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = FoodItem
        fields = (
            'id',
            'category',
            'category_details',
            'name',
            'slug',
            'description',
            'price',
            'discount_price',
            'final_price',
            'image',
            'image_url',
            'is_available',
            'is_featured',
            'is_chef_special',
            'is_spicy',
            'calories',
            'preparation_time',
            'tags',
            'created_at',
            'updated_at',
        )

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
