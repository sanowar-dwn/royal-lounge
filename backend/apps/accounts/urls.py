from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegisterView,
    ProfileView,
    ChangePasswordView,
    CustomerAddressViewSet,
    AdminCustomerListView
)

router = DefaultRouter()
router.register('addresses', CustomerAddressViewSet, basename='customer-address')

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),
    path('admin/customers/', AdminCustomerListView.as_view(), name='admin_customers'),
    path('', include(router.urls)),
]
