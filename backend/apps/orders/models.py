import uuid
from decimal import Decimal
from django.db import models
from django.conf import settings
from apps.products.models import FoodItem
from apps.deliveries.models import DeliveryArea


class Order(models.Model):
    ORDER_STATUS = (
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('preparing', 'Preparing'),
        ('out_for_delivery', 'Out for Delivery / Ready for Pickup'),
        ('delivered', 'Delivered / Completed'),
        ('cancelled', 'Cancelled'),
    )

    DELIVERY_TYPE = (
        ('delivery', 'Home Delivery'),
        ('pickup', 'Restaurant Pickup'),
    )

    PAYMENT_METHOD = (
        ('cod', 'Cash on Delivery'),
        ('sslcommerz', 'SSLCOMMERZ (Online Payment)'),
    )

    PAYMENT_STATUS = (
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    )

    order_number = models.CharField(max_length=32, unique=True, editable=False, db_index=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='orders'
    )
    
    # Customer Details (supports guest and registered)
    customer_name = models.CharField(max_length=150)
    customer_phone = models.CharField(max_length=25, db_index=True)
    customer_email = models.EmailField(blank=True, default='')

    # Delivery & Logistics
    delivery_type = models.CharField(max_length=20, choices=DELIVERY_TYPE, default='delivery')
    delivery_address = models.TextField(blank=True, default='')
    delivery_area = models.CharField(max_length=150, blank=True, default='')
    delivery_instructions = models.TextField(blank=True, default='')
    preferred_date = models.DateField(blank=True, null=True)
    preferred_time_slot = models.CharField(max_length=50, blank=True, default='')

    # Pricing & Calculations
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    coupon_code = models.CharField(max_length=50, blank=True, default='')
    delivery_charge = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)

    # Statuses
    order_status = models.CharField(max_length=30, choices=ORDER_STATUS, default='pending')
    payment_method = models.CharField(max_length=30, choices=PAYMENT_METHOD, default='cod')
    payment_status = models.CharField(max_length=30, choices=PAYMENT_STATUS, default='pending')

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.order_number:
            # Generate readable unique order number like RL-260315-XXXX
            short_id = uuid.uuid4().hex[:6].upper()
            self.order_number = f"RL-{short_id}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order #{self.order_number} - {self.customer_name} (৳{self.total_amount})"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    food_item = models.ForeignKey(FoodItem, on_delete=models.SET_NULL, null=True, blank=True, related_name='order_items')
    food_name = models.CharField(max_length=200)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)

    def save(self, *args, **kwargs):
        self.total_price = Decimal(str(self.unit_price)) * self.quantity
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.quantity}x {self.food_name} for #{self.order.order_number}"
