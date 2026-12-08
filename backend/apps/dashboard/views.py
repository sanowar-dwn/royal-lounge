from datetime import timedelta
from django.utils import timezone
from django.db.models import Sum, Count, F
from django.db.models.functions import TruncDate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from apps.orders.models import Order, OrderItem
from apps.products.models import FoodItem
from django.contrib.auth import get_user_model

User = get_user_model()


class AdminDashboardOverviewView(APIView):
    """Provides key metrics and recent trends for the Admin Dashboard."""
    permission_classes = (permissions.IsAuthenticated,)

    def get(self, request):
        if not getattr(request.user, 'is_staff_or_admin', False):
            return Response({"detail": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        now = timezone.now()
        today = now.date()

        total_orders = Order.objects.count()
        today_orders = Order.objects.filter(created_at__date=today).count()
        pending_orders = Order.objects.filter(order_status='pending').count()
        completed_orders = Order.objects.filter(order_status='delivered').count()

        total_sales = Order.objects.exclude(order_status='cancelled').aggregate(total=Sum('total_amount'))['total'] or 0.00
        today_sales = Order.objects.exclude(order_status='cancelled').filter(created_at__date=today).aggregate(total=Sum('total_amount'))['total'] or 0.00

        total_customers = User.objects.filter(role='customer').count()
        total_foods = FoodItem.objects.count()

        # Last 7 days sales trend
        seven_days_ago = today - timedelta(days=6)
        daily_trends = (
            Order.objects.exclude(order_status='cancelled')
            .filter(created_at__date__gte=seven_days_ago)
            .annotate(date=TruncDate('created_at'))
            .values('date')
            .annotate(revenue=Sum('total_amount'), orders=Count('id'))
            .order_by('date')
        )

        trend_dict = {item['date'].strftime('%Y-%m-%d'): {'revenue': float(item['revenue']), 'orders': item['orders']} for item in daily_trends}
        chart_data = []
        for i in range(7):
            d = (seven_days_ago + timedelta(days=i)).strftime('%Y-%m-%d')
            chart_data.append({
                'date': d,
                'revenue': trend_dict.get(d, {}).get('revenue', 0.0),
                'orders': trend_dict.get(d, {}).get('orders', 0)
            })

        # Top 5 best selling items
        top_items = (
            OrderItem.objects.values('food_name')
            .annotate(total_qty=Sum('quantity'), total_revenue=Sum('total_price'))
            .order_by('-total_qty')[:5]
        )

        # Recent 8 orders
        recent_orders_qs = Order.objects.prefetch_related('items').all().order_by('-created_at')[:8]
        recent_orders = []
        for o in recent_orders_qs:
            recent_orders.append({
                'id': o.id,
                'order_number': o.order_number,
                'customer_name': o.customer_name,
                'customer_phone': o.customer_phone,
                'total_amount': float(o.total_amount),
                'order_status': o.order_status,
                'payment_method': o.payment_method,
                'payment_status': o.payment_status,
                'created_at': o.created_at.strftime('%Y-%m-%d %H:%M'),
            })

        return Response({
            'kpis': {
                'total_orders': total_orders,
                'today_orders': today_orders,
                'pending_orders': pending_orders,
                'completed_orders': completed_orders,
                'total_sales': float(total_sales),
                'today_sales': float(today_sales),
                'total_customers': total_customers,
                'total_foods': total_foods,
            },
            'sales_chart': chart_data,
            'top_selling': list(top_items),
            'recent_orders': recent_orders,
        })


class AdminReportsView(APIView):
    """Provides detailed sales and performance reporting."""
    permission_classes = (permissions.IsAuthenticated,)

    def get(self, request):
        if not getattr(request.user, 'is_staff_or_admin', False):
            return Response({"detail": "Permission denied."}, status=status.HTTP_403_FORBIDDEN)

        # Order status breakdown
        status_summary = Order.objects.values('order_status').annotate(count=Count('id'), total_val=Sum('total_amount'))
        
        # Payment method breakdown
        payment_summary = Order.objects.values('payment_method').annotate(count=Count('id'), total_val=Sum('total_amount'))

        # Best selling items full
        best_sellers = (
            OrderItem.objects.values('food_name')
            .annotate(total_quantity=Sum('quantity'), total_revenue=Sum('total_price'))
            .order_by('-total_quantity')[:15]
        )

        return Response({
            'status_summary': list(status_summary),
            'payment_summary': list(payment_summary),
            'best_sellers': list(best_sellers),
        })
