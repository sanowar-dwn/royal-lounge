from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    OrderCreateView,
    CustomerOrderListView,
    CustomerOrderDetailView,
    OrderTrackView,
    AdminOrderViewSet
)

router = DefaultRouter()
router.register('admin', AdminOrderViewSet, basename='admin-orders')

urlpatterns = [
    path('create/', OrderCreateView.as_view(), name='order-create'),
    path('my-orders/', CustomerOrderListView.as_view(), name='customer-orders'),
    path('my-orders/<str:order_number>/', CustomerOrderDetailView.as_view(), name='customer-order-detail'),
    path('track/', OrderTrackView.as_view(), name='order-track'),
    path('', include(router.urls)),
]
