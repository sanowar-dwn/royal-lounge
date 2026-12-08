from django.contrib import admin
from .models import DeliverySetting, DeliveryArea

@admin.register(DeliverySetting)
class DeliverySettingAdmin(admin.ModelAdmin):
    list_display = ('default_delivery_charge', 'free_delivery_threshold', 'is_delivery_enabled', 'estimated_delivery_time')

@admin.register(DeliveryArea)
class DeliveryAreaAdmin(admin.ModelAdmin):
    list_display = ('name', 'charge', 'estimated_minutes', 'is_active')
    list_editable = ('charge', 'estimated_minutes', 'is_active')
