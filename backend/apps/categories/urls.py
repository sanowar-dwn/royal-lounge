from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryListView, CategoryAdminViewSet

router = DefaultRouter()
router.register('admin', CategoryAdminViewSet, basename='admin-categories')

urlpatterns = [
    path('', CategoryListView.as_view(), name='category-list'),
    path('', include(router.urls)),
]
