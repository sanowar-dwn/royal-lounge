from rest_framework import generics, viewsets, permissions
from .models import Category
from .serializers import CategorySerializer


class CategoryListView(generics.ListAPIView):
    """Public category listing for customers."""
    serializer_class = CategorySerializer
    permission_classes = (permissions.AllowAny,)
    pagination_class = None

    def get_queryset(self):
        return Category.objects.filter(is_active=True).order_by('display_order', 'name')


class CategoryAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD viewset for categories."""
    queryset = Category.objects.all().order_by('display_order', 'name')
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if self.action not in ['list', 'retrieve'] and not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")
