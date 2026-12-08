from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PublicDeliveryAreaListView,
    PublicDeliverySettingsView,
    DeliveryAreaAdminViewSet,
    DeliverySettingAdminView
)

router = DefaultRouter()
router.register('admin/areas', DeliveryAreaAdminViewSet, basename='admin-delivery-areas')

urlpatterns = [
    path('areas/', PublicDeliveryAreaListView.as_view(), name='public-delivery-areas'),
    path('settings/', PublicDeliverySettingsView.as_view(), name='public-delivery-settings'),
    path('admin/settings/', DeliverySettingAdminView.as_view(), name='admin-delivery-settings'),
    path('', include(router.urls)),
]
