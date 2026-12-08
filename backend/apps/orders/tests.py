from decimal import Decimal
from django.test import TestCase
from django.urls import reverse
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from apps.categories.models import Category
from apps.products.models import FoodItem
from apps.coupons.models import Coupon
from apps.deliveries.models import DeliveryArea, DeliverySetting
from apps.orders.models import Order

User = get_user_model()


class RoyalLoungeIntegrationTests(TestCase):
    def setUp(self):
        self.client = APIClient()

        # Admin user
        self.admin_user = User.objects.create_user(
            username='admin_test',
            email='admin@test.com',
            password='Password123!',
            role='admin',
            is_staff=True
        )

        # Customer user
        self.customer_user = User.objects.create_user(
            username='customer_test',
            email='customer@test.com',
            password='Password123!',
            phone='+8801700000000',
            role='customer'
        )

        # Category & FoodItem
        self.category = Category.objects.create(name='Biryani', slug='biryani')
        self.food_item = FoodItem.objects.create(
            category=self.category,
            name='Kacchi Biryani',
            price=Decimal('400.00'),
            discount_price=Decimal('350.00'),
            is_available=True
        )

        # Delivery settings and area
        DeliverySetting.objects.create(
            default_delivery_charge=Decimal('50.00'),
            free_delivery_threshold=Decimal('1000.00')
        )
        self.area = DeliveryArea.objects.create(
            name='Maijdee Court',
            charge=Decimal('40.00'),
            estimated_minutes=25,
            is_active=True
        )

        # Coupon
        self.coupon = Coupon.objects.create(
            code='SAVE10',
            discount_type='percentage',
            discount_amount=Decimal('10.00'),
            min_purchase=Decimal('300.00'),
            is_active=True
        )

    def test_customer_registration_and_login(self):
        # Registration
        reg_response = self.client.post('/api/auth/register/', {
            'email': 'newcustomer@test.com',
            'first_name': 'New',
            'last_name': 'Customer',
            'phone': '+8801811111111',
            'password': 'StrongPassword123!',
            'password_confirm': 'StrongPassword123!'
        })
        self.assertEqual(reg_response.status_code, status.HTTP_201_CREATED)
        self.assertIn('tokens', reg_response.data)

        # Login
        login_response = self.client.post('/api/auth/login/', {
            'email': 'newcustomer@test.com',
            'password': 'StrongPassword123!'
        })
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
        self.assertIn('access', login_response.data)

    def test_coupon_validation(self):
        val_response = self.client.post('/api/coupons/validate/', {
            'code': 'SAVE10',
            'subtotal': '700.00'
        })
        self.assertEqual(val_response.status_code, status.HTTP_200_OK)
        self.assertTrue(val_response.data['valid'])
        # 10% of 700 is 70
        self.assertEqual(val_response.data['discount_amount'], 70.0)

    def test_guest_checkout_order_creation(self):
        # 2 x Kacchi Biryani @ 350 = 700 subtotal
        # Area 'Maijdee Court' delivery = 40
        # Coupon 'SAVE10' = -70
        # Expected total = 700 - 70 + 40 = 670.00
        order_payload = {
            'customer_name': 'Rahim Uddin',
            'customer_phone': '01819998877',
            'customer_email': 'rahim@example.com',
            'delivery_type': 'delivery',
            'delivery_address': 'House 12, Maijdee',
            'delivery_area': 'Maijdee Court',
            'delivery_instructions': 'Call when near',
            'coupon_code': 'SAVE10',
            'payment_method': 'cod',
            'items': [
                {'food_id': self.food_item.id, 'quantity': 2}
            ]
        }
        res = self.client.post('/api/orders/create/', order_payload, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        order_data = res.data['order']
        self.assertEqual(float(order_data['subtotal']), 700.0)
        self.assertEqual(float(order_data['discount_amount']), 70.0)
        self.assertEqual(float(order_data['delivery_charge']), 40.0)
        self.assertEqual(float(order_data['total_amount']), 670.0)
        self.assertEqual(order_data['order_status'], 'pending')
        self.assertEqual(order_data['payment_status'], 'pending')

        # Public order tracking test
        track_res = self.client.post('/api/orders/track/', {
            'order_number': order_data['order_number'],
            'phone': '01819998877'
        })
        self.assertEqual(track_res.status_code, status.HTTP_200_OK)
        self.assertEqual(track_res.data['order_number'], order_data['order_number'])

    def test_admin_dashboard_overview_access(self):
        # Unauthenticated access should be denied
        res = self.client.get('/api/dashboard/overview/')
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Authenticate as admin
        self.client.force_authenticate(user=self.admin_user)
        admin_res = self.client.get('/api/dashboard/overview/')
        self.assertEqual(admin_res.status_code, status.HTTP_200_OK)
        self.assertIn('kpis', admin_res.data)
        self.assertIn('sales_chart', admin_res.data)
