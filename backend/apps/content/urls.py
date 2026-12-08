from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PublicBannerListView,
    PublicGalleryListView,
    PublicRestaurantInfoView,
    BannerAdminViewSet,
    GalleryAdminViewSet,
    RestaurantInfoAdminView
)

router = DefaultRouter()
router.register('admin/banners', BannerAdminViewSet, basename='admin-banners')
router.register('admin/gallery', GalleryAdminViewSet, basename='admin-gallery')

urlpatterns = [
    path('banners/', PublicBannerListView.as_view(), name='public-banners'),
    path('gallery/', PublicGalleryListView.as_view(), name='public-gallery'),
    path('info/', PublicRestaurantInfoView.as_view(), name='public-info'),
    path('admin/info/', RestaurantInfoAdminView.as_view(), name='admin-info'),
    path('', include(router.urls)),
]
