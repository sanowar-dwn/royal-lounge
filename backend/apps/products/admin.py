from django.contrib import admin
from .models import FoodItem

@admin.register(FoodItem)
class FoodItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'discount_price', 'is_available', 'is_featured', 'is_chef_special')
    list_filter = ('category', 'is_available', 'is_featured', 'is_chef_special')
    search_fields = ('name', 'description', 'tags')
    list_editable = ('price', 'discount_price', 'is_available', 'is_featured')
    prepopulated_fields = {'slug': ('name',)}
