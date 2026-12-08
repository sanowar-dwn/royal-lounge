from rest_framework import generics, status, viewsets, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.db.models import Count, Sum
from .models import CustomerAddress
from .serializers import (
    UserRegistrationSerializer,
    UserProfileSerializer,
    ChangePasswordSerializer,
    CustomerAddressSerializer
)

User = get_user_model()


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = UserRegistrationSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            "message": "Registration successful.",
            "user": UserProfileSerializer(user).data,
            "tokens": {
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)


class ProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = UserProfileSerializer

    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            request.user.set_password(serializer.validated_data['new_password'])
            request.user.save()
            return Response({"message": "Password changed successfully."})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CustomerAddressViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerAddressSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return CustomerAddress.objects.filter(user=self.request.user)


class AdminCustomerListView(APIView):
    """Admin view to inspect registered customers and order history summary."""
    permission_classes = (permissions.IsAuthenticated,)

    def get(self, request):
        if not request.user.is_staff_or_admin:
            return Response({"detail": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        customers = User.objects.filter(role='customer').annotate(
            total_orders=Count('orders'),
            total_spent=Sum('orders__total_amount')
        ).order_by('-date_joined')

        data = []
        for c in customers:
            data.append({
                "id": c.id,
                "email": c.email,
                "username": c.username,
                "full_name": c.get_full_name(),
                "phone": c.phone or '',
                "total_orders": c.total_orders,
                "total_spent": float(c.total_spent or 0),
                "date_joined": c.date_joined.strftime('%Y-%m-%d %H:%M'),
            })

        return Response(data)
