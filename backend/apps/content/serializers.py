from rest_framework import serializers
from .models import Banner, GalleryImage, RestaurantInfo


class BannerSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Banner
        fields = ('id', 'title', 'subtitle', 'badge', 'image', 'image_url', 'cta_text', 'cta_link', 'display_order', 'is_active', 'created_at')

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class GalleryImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = GalleryImage
        fields = ('id', 'title', 'image', 'image_url', 'tag', 'display_order', 'is_active', 'created_at')

    def get_image_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class RestaurantInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = RestaurantInfo
        fields = (
            'id',
            'name',
            'tagline',
            'about_story',
            'address',
            'phone',
            'email',
            'opening_hours',
            'whatsapp_number',
            'facebook_url',
            'instagram_url',
            'tiktok_url',
            'linkedin_url',
            'google_maps_iframe'
        )
