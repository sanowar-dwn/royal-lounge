from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FoodItemListView, FoodItemDetailView, FoodItemAdminViewSet

router = DefaultRouter()
router.register('admin', FoodItemAdminViewSet, basename='admin-products')

urlpatterns = [
    path('', FoodItemListView.as_view(), name='food-list'),
    path('item/<slug:slug>/', FoodItemDetailView.as_view(), name='food-detail'),
    path('', include(router.urls)),
]
