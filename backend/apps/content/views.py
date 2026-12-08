from rest_framework import generics, viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Banner, GalleryImage, RestaurantInfo
from .serializers import BannerSerializer, GalleryImageSerializer, RestaurantInfoSerializer


class PublicBannerListView(generics.ListAPIView):
    """Active homepage promotional banners."""
    serializer_class = BannerSerializer
    permission_classes = (permissions.AllowAny,)
    pagination_class = None

    def get_queryset(self):
        return Banner.objects.filter(is_active=True).order_by('display_order', '-created_at')


class PublicGalleryListView(generics.ListAPIView):
    """Active restaurant ambiance and food gallery images."""
    serializer_class = GalleryImageSerializer
    permission_classes = (permissions.AllowAny,)
    pagination_class = None

    def get_queryset(self):
        return GalleryImage.objects.filter(is_active=True).order_by('display_order', '-created_at')


class PublicRestaurantInfoView(APIView):
    """Restaurant contact, opening hours, story, map embed."""
    permission_classes = (permissions.AllowAny,)

    def get(self, request):
        info = RestaurantInfo.get_info()
        return Response(RestaurantInfoSerializer(info).data)


class BannerAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD for homepage banners."""
    queryset = Banner.objects.all().order_by('display_order', '-created_at')
    serializer_class = BannerSerializer
    pagination_class = None

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")


class GalleryAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD for restaurant gallery."""
    queryset = GalleryImage.objects.all().order_by('display_order', '-created_at')
    serializer_class = GalleryImageSerializer
    pagination_class = None

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")


class RestaurantInfoAdminView(generics.RetrieveUpdateAPIView):
    """Admin view to update restaurant brand info, story, hours."""
    serializer_class = RestaurantInfoSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return RestaurantInfo.get_info()

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")
