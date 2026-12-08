from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Coupon
from .serializers import CouponSerializer, CouponValidateSerializer


class ValidateCouponView(APIView):
    """Public endpoint to validate a coupon against order subtotal."""
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = CouponValidateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        code = serializer.validated_data['code'].strip().upper()
        subtotal = serializer.validated_data['subtotal']

        try:
            coupon = Coupon.objects.get(code__iexact=code)
        except Coupon.DoesNotExist:
            return Response({
                "valid": False,
                "message": "Invalid coupon code.",
                "discount_amount": 0.00
            }, status=status.HTTP_400_BAD_REQUEST)

        valid, msg = coupon.is_valid_now()
        if not valid:
            return Response({
                "valid": False,
                "message": msg,
                "discount_amount": 0.00
            }, status=status.HTTP_400_BAD_REQUEST)

        discount, message = coupon.calculate_discount(subtotal)
        if discount <= 0:
            return Response({
                "valid": False,
                "message": message,
                "discount_amount": 0.00
            }, status=status.HTTP_400_BAD_REQUEST)

        return Response({
            "valid": True,
            "code": coupon.code,
            "discount_type": coupon.discount_type,
            "discount_value": float(coupon.discount_amount),
            "discount_amount": float(discount),
            "message": f"Coupon '{coupon.code}' applied! Saved ৳{discount}"
        })


class CouponAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD viewset for Coupons."""
    queryset = Coupon.objects.all().order_by('-created_at')
    serializer_class = CouponSerializer
    pagination_class = None

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")
