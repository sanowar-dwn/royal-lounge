from decimal import Decimal
from rest_framework import serializers
from django.db import transaction
from .models import Order, OrderItem
from apps.products.models import FoodItem
from apps.coupons.models import Coupon
from apps.deliveries.models import DeliveryArea, DeliverySetting
from apps.payments.sslcommerz import SSLCOMMERZGateway
from apps.payments.models import PaymentTransaction


class OrderItemInputSerializer(serializers.Serializer):
    food_id = serializers.IntegerField(required=True)
    quantity = serializers.IntegerField(required=True, min_value=1)


class OrderItemDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ('id', 'food_item', 'food_name', 'unit_price', 'quantity', 'total_price')


class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemDetailSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = (
            'id',
            'order_number',
            'customer_name',
            'customer_phone',
            'customer_email',
            'delivery_type',
            'delivery_address',
            'delivery_area',
            'delivery_instructions',
            'preferred_date',
            'preferred_time_slot',
            'subtotal',
            'discount_amount',
            'coupon_code',
            'delivery_charge',
            'total_amount',
            'order_status',
            'payment_method',
            'payment_status',
            'items',
            'created_at',
            'updated_at'
        )


class OrderCreateSerializer(serializers.Serializer):
    items = OrderItemInputSerializer(many=True, required=True)
    customer_name = serializers.CharField(max_length=150, required=True)
    customer_phone = serializers.CharField(max_length=25, required=True)
    customer_email = serializers.EmailField(required=False, allow_blank=True, default='')

    delivery_type = serializers.ChoiceField(choices=Order.DELIVERY_TYPE, default='delivery')
    delivery_address = serializers.CharField(required=False, allow_blank=True, default='')
    delivery_area = serializers.CharField(required=False, allow_blank=True, default='')
    delivery_instructions = serializers.CharField(required=False, allow_blank=True, default='')
    preferred_date = serializers.DateField(required=False, allow_null=True)
    preferred_time_slot = serializers.CharField(required=False, allow_blank=True, default='')

    coupon_code = serializers.CharField(required=False, allow_blank=True, default='')
    payment_method = serializers.ChoiceField(choices=Order.PAYMENT_METHOD, default='cod')

    def validate(self, attrs):
        if not attrs.get('items'):
            raise serializers.ValidationError({"items": "Cart is empty. Please add items to place an order."})

        if attrs.get('delivery_type') == 'delivery':
            if not attrs.get('delivery_address'):
                raise serializers.ValidationError({"delivery_address": "Delivery address is required for home delivery."})
            if not attrs.get('delivery_area'):
                raise serializers.ValidationError({"delivery_area": "Please select a delivery area in Noakhali."})
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        user = self.context['request'].user if self.context['request'].user.is_authenticated else None
        coupon_code = validated_data.get('coupon_code', '').strip().upper()
        delivery_type = validated_data.get('delivery_type', 'delivery')
        delivery_area_name = validated_data.get('delivery_area', '')

        # 1. Calculate real subtotal from database items
        subtotal = Decimal('0.00')
        order_items_to_create = []

        food_ids = [item['food_id'] for item in items_data]
        foods = FoodItem.objects.filter(id__in=food_ids).in_bulk()

        for item in items_data:
            f_id = item['food_id']
            qty = item['quantity']
            food = foods.get(f_id)
            if not food:
                raise serializers.ValidationError({"items": f"Food item with id {f_id} not found."})
            if not food.is_available:
                raise serializers.ValidationError({"items": f"'{food.name}' is currently unavailable."})

            unit_price = Decimal(str(food.final_price))
            line_total = unit_price * qty
            subtotal += line_total

            order_items_to_create.append({
                'food_item': food,
                'food_name': food.name,
                'unit_price': unit_price,
                'quantity': qty,
                'total_price': line_total
            })

        # 2. Coupon discount verification
        discount = Decimal('0.00')
        coupon_obj = None
        if coupon_code:
            try:
                coupon_obj = Coupon.objects.select_for_update().get(code__iexact=coupon_code)
                valid, msg = coupon_obj.is_valid_now()
                if valid:
                    calculated_discount, _ = coupon_obj.calculate_discount(subtotal)
                    discount = calculated_discount
                    coupon_obj.times_used += 1
                    coupon_obj.save()
            except Coupon.DoesNotExist:
                discount = Decimal('0.00')

        # 3. Delivery charge calculation
        delivery_charge = Decimal('0.00')
        if delivery_type == 'delivery':
            try:
                area = DeliveryArea.objects.get(name__iexact=delivery_area_name, is_active=True)
                delivery_charge = area.get_delivery_fee(subtotal)
            except DeliveryArea.DoesNotExist:
                setting = DeliverySetting.get_settings()
                if subtotal >= setting.free_delivery_threshold:
                    delivery_charge = Decimal('0.00')
                else:
                    delivery_charge = setting.default_delivery_charge

        # 4. Total calculation
        total_amount = max(Decimal('0.00'), subtotal - discount + delivery_charge)

        # 5. Create Order
        order = Order.objects.create(
            user=user,
            customer_name=validated_data['customer_name'],
            customer_phone=validated_data['customer_phone'],
            customer_email=validated_data.get('customer_email', ''),
            delivery_type=delivery_type,
            delivery_address=validated_data.get('delivery_address', ''),
            delivery_area=delivery_area_name,
            delivery_instructions=validated_data.get('delivery_instructions', ''),
            preferred_date=validated_data.get('preferred_date'),
            preferred_time_slot=validated_data.get('preferred_time_slot', ''),
            subtotal=subtotal,
            discount_amount=discount,
            coupon_code=coupon_code if discount > 0 else '',
            delivery_charge=delivery_charge,
            total_amount=total_amount,
            payment_method=validated_data.get('payment_method', 'cod'),
            order_status='pending',
            payment_status='pending'
        )

        for oi in order_items_to_create:
            OrderItem.objects.create(
                order=order,
                food_item=oi['food_item'],
                food_name=oi['food_name'],
                unit_price=oi['unit_price'],
                quantity=oi['quantity'],
                total_price=oi['total_price']
            )

        # 6. Payment initiation if SSLCOMMERZ
        payment_redirect_url = None
        if order.payment_method == 'sslcommerz':
            gateway = SSLCOMMERZGateway()
            res = gateway.initiate_session(order, self.context.get('request'))
            if res.get('success'):
                payment_redirect_url = res.get('gateway_url')
                PaymentTransaction.objects.create(
                    order=order,
                    transaction_id=res.get('tran_id'),
                    amount=order.total_amount,
                    currency='BDT',
                    status='pending',
                    gateway_response=res.get('raw', {})
                )
            else:
                # Gateway couldn't be reached or credentials test failed
                order.payment_method = 'cod'
                order.save()

        order._payment_redirect_url = payment_redirect_url
        return order
