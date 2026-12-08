from rest_framework import serializers
from .models import DeliveryArea, DeliverySetting


class DeliveryAreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryArea
        fields = ('id', 'name', 'charge', 'estimated_minutes', 'is_active', 'created_at')


class DeliverySettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliverySetting
        fields = (
            'id',
            'default_delivery_charge',
            'free_delivery_threshold',
            'is_delivery_enabled',
            'estimated_delivery_time',
            'delivery_notice'
        )
