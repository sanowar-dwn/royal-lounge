from rest_framework import generics, viewsets, permissions, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Q
from .models import Order
from .serializers import OrderCreateSerializer, OrderDetailSerializer


class OrderCreateView(APIView):
    """Create an order for guests or logged-in customers."""
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        order = serializer.save()

        redirect_url = getattr(order, '_payment_redirect_url', None)

        return Response({
            "message": "Order created successfully!",
            "order": OrderDetailSerializer(order).data,
            "payment_redirect_url": redirect_url
        }, status=status.HTTP_201_CREATED)


class CustomerOrderListView(generics.ListAPIView):
    """Customer's own orders list."""
    serializer_class = OrderDetailSerializer
    permission_classes = (permissions.IsAuthenticated,)
    pagination_class = None

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items').order_by('-created_at')


class CustomerOrderDetailView(generics.RetrieveAPIView):
    """Customer's own order detail by order_number."""
    serializer_class = OrderDetailSerializer
    permission_classes = (permissions.IsAuthenticated,)
    lookup_field = 'order_number'

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')


class OrderTrackView(APIView):
    """Public live tracking lookup by order_number and phone."""
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        order_number = request.data.get('order_number', '').strip().upper()
        phone = request.data.get('phone', '').strip()

        if not order_number or not phone:
            return Response({
                "detail": "Both Order ID and Phone Number are required for tracking."
            }, status=status.HTTP_400_BAD_REQUEST)

        # Match phone loosely (last 8 digits or exact match)
        clean_phone = phone.replace(' ', '').replace('-', '').replace('+88', '')
        
        try:
            order = Order.objects.prefetch_related('items').filter(
                order_number__iexact=order_number
            ).filter(
                Q(customer_phone__icontains=clean_phone) | Q(customer_phone=phone)
            ).first()

            if not order:
                return Response({
                    "detail": "No matching order found. Please check your Order ID and Phone Number."
                }, status=status.HTTP_404_NOT_FOUND)

            return Response(OrderDetailSerializer(order).data)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class AdminOrderViewSet(viewsets.ModelViewSet):
    """Admin full order management viewset."""
    queryset = Order.objects.prefetch_related('items').all().order_by('-created_at')
    serializer_class = OrderDetailSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['order_number', 'customer_name', 'customer_phone', 'customer_email', 'delivery_area']
    pagination_class = None

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

    def check_permissions(self, request):
        super().check_permissions(request)
        if not getattr(request.user, 'is_staff_or_admin', False):
            self.permission_denied(request, message="Staff or Admin permissions required.")

    def get_queryset(self):
        qs = super().get_queryset()
        status_param = self.request.query_params.get('status')
        payment_param = self.request.query_params.get('payment_status')
        date_param = self.request.query_params.get('date')

        if status_param and status_param != 'all':
            qs = qs.filter(order_status=status_param)
        if payment_param and payment_param != 'all':
            qs = qs.filter(payment_status=payment_param)
        if date_param:
            qs = qs.filter(created_at__date=date_param)
        return qs
