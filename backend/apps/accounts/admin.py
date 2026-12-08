from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, CustomerAddress


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'phone', 'role', 'is_staff')
    list_filter = ('role', 'is_staff', 'is_superuser')
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('phone', 'role', 'avatar')}),
    )


@admin.register(CustomerAddress)
class CustomerAddressAdmin(admin.ModelAdmin):
    list_display = ('recipient_name', 'user', 'title', 'area', 'phone', 'is_default')
    list_filter = ('area', 'is_default')
