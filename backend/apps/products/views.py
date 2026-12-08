from rest_framework import generics, viewsets, permissions, filters
from django.db.models import Q
from .models import FoodItem
from .serializers import FoodItemSerializer


class FoodItemListView(generics.ListAPIView):
    """Public Food list with category filter and search."""
    serializer_class = FoodItemSerializer
    permission_classes = (permissions.AllowAny,)
    pagination_class = None

    def get_queryset(self):
        qs = FoodItem.objects.select_related('category').filter(is_available=True)
        category_slug = self.request.query_params.get('category')
        category_id = self.request.query_params.get('category_id')
        search = self.request.query_params.get('search')
        featured = self.request.query_params.get('featured')
        chef_special = self.request.query_params.get('chef_special')

        if category_slug:
            qs = qs.filter(category__slug=category_slug)
        if category_id:
            qs = qs.filter(category_id=category_id)
        if featured == 'true':
            qs = qs.filter(is_featured=True)
        if chef_special == 'true':
            qs = qs.filter(is_chef_special=True)
        if search:
            qs = qs.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search) |
                Q(tags__icontains=search)
            )
        return qs


class FoodItemDetailView(generics.RetrieveAPIView):
    """Public Food Item details by slug or pk."""
    serializer_class = FoodItemSerializer
    permission_classes = (permissions.AllowAny,)
    queryset = FoodItem.objects.all()
    lookup_field = 'slug'


class FoodItemAdminViewSet(viewsets.ModelViewSet):
    """Admin CRUD viewset for Food Items."""
    queryset = FoodItem.objects.select_related('category').all().order_by('-created_at')
    serializer_class = FoodItemSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'description', 'category__name', 'tags']
    pagination_class = None

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if self.action not in ['list', 'retrieve'] and not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")
