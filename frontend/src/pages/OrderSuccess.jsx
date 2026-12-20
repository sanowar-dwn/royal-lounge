import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import {
  CheckCircle2,
  Printer,
  Compass,
  ArrowRight,
  Truck,
  Phone,
  MapPin,
  Calendar,
  UtensilsCrossed,
  Copy,
  Check
} from 'lucide-react';

import { mockStore } from '../mock/mockStore';

const OrderSuccess = () => {
  const { orderNumber } = useParams();
  const [searchParams] = useSearchParams();
  const paymentStatus = searchParams.get('payment');

  const [order, setOrder] = useState(() => mockStore.getOrderDetail(orderNumber));
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (orderNumber) {
      orderService.trackOrder(orderNumber, '')
        .then(data => {
          if (data) setOrder(data);
          setLoading(false);
        })
        .catch(() => {
          setOrder(mockStore.getOrderDetail(orderNumber));
          setLoading(false);
        });
    }
  }, [orderNumber]);

  const handleCopyOrderNumber = () => {
    navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
      
      {/* Success Hero Header */}
      <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-2xl">
        <div className="w-20 h-20 bg-emerald-500/20 text-[#4A563C] rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
          Thank You! Your Order is Placed
        </h1>

        <p className="text-[#202020] text-sm sm:text-base max-w-lg mx-auto">
          We’ve received your order and our chefs at Royal Lounge Noakhali are preparing fresh, authentic flavors for you.
        </p>

        {/* Order Number Box */}
        <div className="inline-flex items-center gap-3 bg-[#EDE4DC] border border-[#6D7D5A]/50 px-6 py-3 rounded-2xl">
          <span className="text-xs text-[#666666] font-semibold uppercase tracking-wider">
            Order Reference:
          </span>
          <span className="font-mono text-xl font-bold text-[#6D7D5A]">
            {orderNumber}
          </span>
          <button
            onClick={handleCopyOrderNumber}
            className="p-1 text-[#666666] hover:text-black"
            title="Copy Order ID"
          >
            {copied ? <Check className="w-4 h-4 text-[#4A563C]" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {paymentStatus === 'cancelled' && (
          <p className="text-[#6D7D5A] text-xs mt-2">
            Online payment was cancelled. Your order has been placed as Cash on Delivery.
          </p>
        )}
      </div>

      {/* Order Details & Summary Card */}
      {order && (
        <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-black/10 pb-4">
            <div>
              <span className="text-xs text-[#6D7D5A] font-bold uppercase tracking-wider">
                Order Status
              </span>
              <p className="text-lg font-bold text-[#000000] capitalize">
                {order.order_status.replace('_', ' ')}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#666666] font-semibold uppercase tracking-wider">
                Payment ({order.payment_method?.toUpperCase()})
              </span>
              <p className={`text-sm font-bold uppercase ${order.payment_status === 'paid' ? 'text-[#4A563C]' : 'text-[#6D7D5A]'}`}>
                {order.payment_status}
              </p>
            </div>
          </div>

          {/* Delivery Logistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#202020]">
            <div className="space-y-1">
              <p className="text-xs text-[#666666] font-semibold uppercase">Customer</p>
              <p className="font-semibold text-[#000000]">{order.customer_name}</p>
              <p className="text-[#666666]">{order.customer_phone}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-[#666666] font-semibold uppercase">
                {order.delivery_type === 'delivery' ? 'Delivery Destination' : 'Pickup Location'}
              </p>
              <p className="font-semibold text-[#000000]">{order.delivery_area}</p>
              <p className="text-[#666666]">{order.delivery_address}</p>
            </div>
          </div>

          {/* Ordered Food Items Table */}
          <div className="pt-4 border-t border-black/10">
            <h4 className="text-xs text-[#666666] font-semibold uppercase tracking-wider mb-3">
              Ordered Items
            </h4>
            <div className="space-y-2.5">
              {order.items?.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-[#202020]">
                    <strong className="text-[#6D7D5A]">{item.quantity}x</strong> {item.food_name}
                  </span>
                  <span className="font-semibold text-[#000000]">৳{item.total_price}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-black/10 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#666666]">
                <span>Subtotal</span>
                <span>৳{order.subtotal}</span>
              </div>
              {parseFloat(order.discount_amount) > 0 && (
                <div className="flex justify-between text-[#4A563C]">
                  <span>Discount</span>
                  <span>-৳{order.discount_amount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#666666]">
                <span>Delivery Charge</span>
                <span>৳{order.delivery_charge}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#000000] pt-2 border-t border-black/10">
                <span>Grand Total</span>
                <span className="text-[#6D7D5A] text-xl font-black">৳{order.total_amount}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to={`/order-track?order_number=${orderNumber}`}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-[#202020] hover:brightness-110 shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2"
        >
          <Compass className="w-5 h-5" />
          <span>Track Order Progress</span>
        </Link>

        <button
          onClick={handlePrint}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-[#202020] bg-[#F4ECE5] hover:bg-[#EDE4DC] border border-black/15 transition-colors flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>

        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-[#202020] hover:text-black transition-colors text-center"
        >
          Back to Home
        </Link>
      </div>

    </div>
  );
};

export default OrderSuccess;
