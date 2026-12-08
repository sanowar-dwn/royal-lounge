from rest_framework import serializers
from .models import Coupon


class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = (
            'id',
            'code',
            'discount_type',
            'discount_amount',
            'min_purchase',
            'max_discount',
            'usage_limit',
            'times_used',
            'valid_from',
            'valid_to',
            'is_active',
            'created_at'
        )


class CouponValidateSerializer(serializers.Serializer):
    code = serializers.CharField(required=True)
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, required=True)
