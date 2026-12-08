from django.contrib import admin
from .models import Banner, GalleryImage, RestaurantInfo

@admin.register(Banner)
class BannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'badge', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')

@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'tag', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')

@admin.register(RestaurantInfo)
class RestaurantInfoAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'opening_hours')
