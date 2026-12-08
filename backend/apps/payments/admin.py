from django.contrib import admin
from .models import PaymentTransaction

@admin.register(PaymentTransaction)
class PaymentTransactionAdmin(admin.ModelAdmin):
    list_display = ('transaction_id', 'order', 'amount', 'currency', 'status', 'card_type', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('transaction_id', 'val_id', 'bank_tran_id', 'order__order_number')
