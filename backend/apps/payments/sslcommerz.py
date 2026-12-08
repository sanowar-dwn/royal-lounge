import requests
import uuid
from decimal import Decimal
from django.conf import settings


class SSLCOMMERZGateway:
    def __init__(self):
        self.store_id = getattr(settings, 'SSLCOMMERZ_STORE_ID', 'testbox')
        self.store_pass = getattr(settings, 'SSLCOMMERZ_STORE_PASS', 'qwerty')
        self.is_sandbox = getattr(settings, 'SSLCOMMERZ_IS_SANDBOX', True)
        
        if self.is_sandbox:
            self.session_api_url = "https://sandbox.sslcommerz.com/gwprocess/v4/api.php"
            self.validation_api_url = "https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php"
        else:
            self.session_api_url = "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
            self.validation_api_url = "https://securepay.sslcommerz.com/validator/api/validationserverAPI.php"

    def initiate_session(self, order, request=None):
        tran_id = f"RLPAY_{order.order_number}_{uuid.uuid4().hex[:6]}"
        backend_url = getattr(settings, 'BACKEND_BASE_URL', 'http://127.0.0.1:8000')

        payload = {
            'store_id': self.store_id,
            'store_passwd': self.store_pass,
            'total_amount': float(order.total_amount),
            'currency': 'BDT',
            'tran_id': tran_id,
            'success_url': f"{backend_url}/api/payments/sslcommerz/success/",
            'fail_url': f"{backend_url}/api/payments/sslcommerz/fail/",
            'cancel_url': f"{backend_url}/api/payments/sslcommerz/cancel/",
            'ipn_url': f"{backend_url}/api/payments/sslcommerz/ipn/",
            'cus_name': order.customer_name,
            'cus_email': order.customer_email or 'customer@royalloungebd.com',
            'cus_add1': order.delivery_address or 'Noakhali',
            'cus_city': 'Noakhali',
            'cus_country': 'Bangladesh',
            'cus_phone': order.customer_phone,
            'shipping_method': 'NO',
            'product_name': f"Order #{order.order_number}",
            'product_category': 'Food & Dining',
            'product_profile': 'general',
            'value_a': str(order.id),
            'value_b': order.order_number,
        }

        try:
            resp = requests.post(self.session_api_url, data=payload, timeout=15)
            data = resp.json()
            if data.get('status') == 'SUCCESS' and data.get('GatewayPageURL'):
                return {
                    'success': True,
                    'gateway_url': data['GatewayPageURL'],
                    'tran_id': tran_id,
                    'raw': data
                }
            else:
                return {
                    'success': False,
                    'error': data.get('failedreason', 'Could not initiate payment session with SSLCOMMERZ.'),
                    'raw': data
                }
        except Exception as e:
            return {
                'success': False,
                'error': f"Payment gateway connection error: {str(e)}",
                'raw': {}
            }

    def validate_payment(self, val_id):
        params = {
            'val_id': val_id,
            'store_id': self.store_id,
            'store_passwd': self.store_pass,
            'format': 'json'
        }
        try:
            resp = requests.get(self.validation_api_url, params=params, timeout=15)
            data = resp.json()
            status = data.get('status')
            if status in ['VALID', 'VALIDATED']:
                return {'valid': True, 'data': data}
            return {'valid': False, 'data': data, 'error': f"Payment validation status: {status}"}
        except Exception as e:
            return {'valid': False, 'data': {}, 'error': str(e)}
