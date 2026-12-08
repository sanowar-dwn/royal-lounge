from rest_framework import generics, viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import DeliveryArea, DeliverySetting
from .serializers import DeliveryAreaSerializer, DeliverySettingSerializer


class PublicDeliveryAreaListView(generics.ListAPIView):
    """List of active serviceable delivery areas for customers."""
    serializer_class = DeliveryAreaSerializer
    permission_classes = (permissions.AllowAny,)
    pagination_class = None

    def get_queryset(self):
        return DeliveryArea.objects.filter(is_active=True).order_by('name')


class PublicDeliverySettingsView(APIView):
    """Public delivery fee and availability configuration."""
    permission_classes = (permissions.AllowAny,)

    def get(self, request):
        setting = DeliverySetting.get_settings()
        serializer = DeliverySettingSerializer(setting)
        return Response(serializer.data)


class DeliveryAreaAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD for delivery areas."""
    queryset = DeliveryArea.objects.all().order_by('name')
    serializer_class = DeliveryAreaSerializer
    pagination_class = None

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")


class DeliverySettingAdminView(generics.RetrieveUpdateAPIView):
    """Admin view to update fixed delivery charges & thresholds."""
    serializer_class = DeliverySettingSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return DeliverySetting.get_settings()

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")
