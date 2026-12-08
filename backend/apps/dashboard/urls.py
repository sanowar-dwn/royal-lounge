from django.urls import path
from .views import AdminDashboardOverviewView, AdminReportsView

urlpatterns = [
    path('overview/', AdminDashboardOverviewView.as_view(), name='admin-dashboard-overview'),
    path('reports/', AdminReportsView.as_view(), name='admin-reports'),
]
