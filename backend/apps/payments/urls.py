from django.urls import path
from .views import (
    SSLCommerzSuccessCallbackView,
    SSLCommerzFailCallbackView,
    SSLCommerzCancelCallbackView,
    SSLCommerzIPNView,
)

urlpatterns = [
    path('sslcommerz/success/', SSLCommerzSuccessCallbackView.as_view(), name='sslcommerz-success'),
    path('sslcommerz/fail/', SSLCommerzFailCallbackView.as_view(), name='sslcommerz-fail'),
    path('sslcommerz/cancel/', SSLCommerzCancelCallbackView.as_view(), name='sslcommerz-cancel'),
    path('sslcommerz/ipn/', SSLCommerzIPNView.as_view(), name='sslcommerz-ipn'),
]
