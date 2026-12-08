from django.db import models
from decimal import Decimal


class DeliverySetting(models.Model):
    default_delivery_charge = models.DecimalField(max_digits=10, decimal_places=2, default=50.00)
    free_delivery_threshold = models.DecimalField(max_digits=10, decimal_places=2, default=1000.00, help_text='Free delivery for orders above this amount')
    is_delivery_enabled = models.BooleanField(default=True)
    estimated_delivery_time = models.CharField(max_length=100, default='30-45 mins')
    delivery_notice = models.CharField(max_length=255, blank=True, default='Delivering fresh & hot meals across Noakhali!')

    def __str__(self):
        return f"Delivery Settings (Charge: ৳{self.default_delivery_charge})"

    @classmethod
    def get_settings(cls):
        obj, _ = cls.objects.get_or_create(id=1)
        return obj


class DeliveryArea(models.Model):
    name = models.CharField(max_length=150, unique=True)
    charge = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True, help_text='Leave blank to use default delivery charge')
    estimated_minutes = models.PositiveIntegerField(default=35, help_text='Average delivery time in minutes')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def get_delivery_fee(self, subtotal=0):
        setting = DeliverySetting.get_settings()
        if Decimal(str(subtotal)) >= setting.free_delivery_threshold:
            return Decimal('0.00')
        if self.charge is not None:
            return self.charge
        return setting.default_delivery_charge

    def __str__(self):
        fee = self.charge if self.charge is not None else "Default"
        return f"{self.name} (৳{fee})"
