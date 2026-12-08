from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ValidateCouponView, CouponAdminViewSet

router = DefaultRouter()
router.register('admin', CouponAdminViewSet, basename='admin-coupons')

urlpatterns = [
    path('validate/', ValidateCouponView.as_view(), name='validate-coupon'),
    path('', include(router.urls)),
]
