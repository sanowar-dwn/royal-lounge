import json
from decimal import Decimal
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.shortcuts import redirect
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import PaymentTransaction
from apps.orders.models import Order
from .sslcommerz import SSLCOMMERZGateway


@method_decorator(csrf_exempt, name='dispatch')
class SSLCommerzSuccessCallbackView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        data = request.data or request.POST
        tran_id = data.get('tran_id')
        val_id = data.get('val_id')
        amount = data.get('amount')
        card_type = data.get('card_type', '')
        bank_tran_id = data.get('bank_tran_id', '')

        frontend_url = getattr(settings, 'FRONTEND_BASE_URL', 'http://localhost:5173')

        try:
            payment_tx = PaymentTransaction.objects.select_related('order').get(transaction_id=tran_id)
            order = payment_tx.order

            # Validate transaction with SSLCOMMERZ backend
            gateway = SSLCOMMERZGateway()
            val_res = gateway.validate_payment(val_id)

            if val_res.get('valid'):
                payment_tx.val_id = val_id
                payment_tx.bank_tran_id = bank_tran_id
                payment_tx.card_type = card_type
                payment_tx.status = 'valid'
                payment_tx.gateway_response = val_res.get('data', {})
                payment_tx.save()

                # Mark order as paid & confirmed safely
                order.payment_status = 'paid'
                if order.order_status == 'pending':
                    order.order_status = 'confirmed'
                order.save()

                return redirect(f"{frontend_url}/order-success/{order.order_number}?payment=success")
            else:
                payment_tx.status = 'failed'
                payment_tx.gateway_response = val_res.get('data', {})
                payment_tx.save()
                order.payment_status = 'failed'
                order.save()
                return redirect(f"{frontend_url}/order-success/{order.order_number}?payment=validation_failed")

        except PaymentTransaction.DoesNotExist:
            return redirect(f"{frontend_url}/order-track?error=payment_not_found")


@method_decorator(csrf_exempt, name='dispatch')
class SSLCommerzFailCallbackView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        data = request.data or request.POST
        tran_id = data.get('tran_id')
        frontend_url = getattr(settings, 'FRONTEND_BASE_URL', 'http://localhost:5173')

        try:
            payment_tx = PaymentTransaction.objects.select_related('order').get(transaction_id=tran_id)
            payment_tx.status = 'failed'
            payment_tx.gateway_response = dict(data)
            payment_tx.save()

            order = payment_tx.order
            order.payment_status = 'failed'
            order.save()
            return redirect(f"{frontend_url}/order-success/{order.order_number}?payment=failed")
        except PaymentTransaction.DoesNotExist:
            return redirect(f"{frontend_url}/order-track?error=payment_failed")


@method_decorator(csrf_exempt, name='dispatch')
class SSLCommerzCancelCallbackView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        data = request.data or request.POST
        tran_id = data.get('tran_id')
        frontend_url = getattr(settings, 'FRONTEND_BASE_URL', 'http://localhost:5173')

        try:
            payment_tx = PaymentTransaction.objects.select_related('order').get(transaction_id=tran_id)
            payment_tx.status = 'cancelled'
            payment_tx.gateway_response = dict(data)
            payment_tx.save()

            order = payment_tx.order
            return redirect(f"{frontend_url}/order-success/{order.order_number}?payment=cancelled")
        except PaymentTransaction.DoesNotExist:
            return redirect(f"{frontend_url}/cart")


@method_decorator(csrf_exempt, name='dispatch')
class SSLCommerzIPNView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        data = request.data or request.POST
        tran_id = data.get('tran_id')
        val_id = data.get('val_id')

        if not tran_id or not val_id:
            return Response({"status": "ignored"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            payment_tx = PaymentTransaction.objects.select_related('order').get(transaction_id=tran_id)
            if payment_tx.status == 'valid':
                return Response({"status": "already_verified"})

            gateway = SSLCOMMERZGateway()
            val_res = gateway.validate_payment(val_id)
            if val_res.get('valid'):
                payment_tx.val_id = val_id
                payment_tx.status = 'valid'
                payment_tx.save()

                order = payment_tx.order
                order.payment_status = 'paid'
                if order.order_status == 'pending':
                    order.order_status = 'confirmed'
                order.save()

                return Response({"status": "success"})
            return Response({"status": "failed"})
        except PaymentTransaction.DoesNotExist:
            return Response({"status": "not_found"}, status=status.HTTP_404_NOT_FOUND)
