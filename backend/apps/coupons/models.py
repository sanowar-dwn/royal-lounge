from django.db import models
from django.utils import timezone
from decimal import Decimal


class Coupon(models.Model):
    DISCOUNT_TYPES = (
        ('percentage', 'Percentage (%)'),
        ('fixed', 'Fixed Amount (৳)'),
    )

    code = models.CharField(max_length=50, unique=True)
    discount_type = models.CharField(max_length=20, choices=DISCOUNT_TYPES, default='percentage')
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, help_text='Percentage or fixed amount in BDT')
    min_purchase = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text='Minimum subtotal required')
    max_discount = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True, help_text='Cap for percentage discounts')
    usage_limit = models.PositiveIntegerField(blank=True, null=True, help_text='Total number of times coupon can be used overall')
    times_used = models.PositiveIntegerField(default=0)
    valid_from = models.DateTimeField(blank=True, null=True)
    valid_to = models.DateTimeField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def is_valid_now(self):
        now = timezone.now()
        if not self.is_active:
            return False, "This coupon is no longer active."
        if self.valid_from and now < self.valid_from:
            return False, "This coupon has not started yet."
        if self.valid_to and now > self.valid_to:
            return False, "This coupon has expired."
        if self.usage_limit and self.times_used >= self.usage_limit:
            return False, "This coupon has reached its maximum usage limit."
        return True, "Valid"

    def calculate_discount(self, subtotal):
        subtotal = Decimal(str(subtotal))
        valid, msg = self.is_valid_now()
        if not valid:
            return Decimal('0.00'), msg

        if subtotal < self.min_purchase:
            return Decimal('0.00'), f"Minimum order amount of ৳{self.min_purchase} required to use this coupon."

        if self.discount_type == 'percentage':
            discount = (subtotal * self.discount_amount) / Decimal('100.00')
            if self.max_discount and discount > self.max_discount:
                discount = self.max_discount
        else:
            discount = min(self.discount_amount, subtotal)

        return discount.quantize(Decimal('0.01')), "Coupon applied successfully"

    def __str__(self):
        return f"{self.code} ({self.get_discount_type_display()} - {self.discount_amount})"
