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
      <div className="bg-[#141620] border border-gray-800 rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-2xl">
        <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white">
          Thank You! Your Order is Placed
        </h1>

        <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto">
          We’ve received your order and our chefs at Royal Lounge Noakhali are preparing fresh, authentic flavors for you.
        </p>

        {/* Order Number Box */}
        <div className="inline-flex items-center gap-3 bg-[#1e202d] border border-amber-500/40 px-6 py-3 rounded-2xl">
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            Order Reference:
          </span>
          <span className="font-mono text-xl font-bold text-amber-400">
            {orderNumber}
          </span>
          <button
            onClick={handleCopyOrderNumber}
            className="p-1 text-gray-400 hover:text-white"
            title="Copy Order ID"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {paymentStatus === 'cancelled' && (
          <p className="text-amber-400 text-xs mt-2">
            Online payment was cancelled. Your order has been placed as Cash on Delivery.
          </p>
        )}
      </div>

      {/* Order Details & Summary Card */}
      {order && (
        <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                Order Status
              </span>
              <p className="text-lg font-bold text-white capitalize">
                {order.order_status.replace('_', ' ')}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                Payment ({order.payment_method?.toUpperCase()})
              </span>
              <p className={`text-sm font-bold uppercase ${order.payment_status === 'paid' ? 'text-emerald-400' : 'text-amber-400'}`}>
                {order.payment_status}
              </p>
            </div>
          </div>

          {/* Delivery Logistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-semibold uppercase">Customer</p>
              <p className="font-semibold text-white">{order.customer_name}</p>
              <p className="text-gray-400">{order.customer_phone}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-semibold uppercase">
                {order.delivery_type === 'delivery' ? 'Delivery Destination' : 'Pickup Location'}
              </p>
              <p className="font-semibold text-white">{order.delivery_area}</p>
              <p className="text-gray-400">{order.delivery_address}</p>
            </div>
          </div>

          {/* Ordered Food Items Table */}
          <div className="pt-4 border-t border-gray-800">
            <h4 className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">
              Ordered Items
            </h4>
            <div className="space-y-2.5">
              {order.items?.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-300">
                    <strong className="text-amber-400">{item.quantity}x</strong> {item.food_name}
                  </span>
                  <span className="font-semibold text-white">৳{item.total_price}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-800/80 space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>৳{order.subtotal}</span>
              </div>
              {parseFloat(order.discount_amount) > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>-৳{order.discount_amount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-400">
                <span>Delivery Charge</span>
                <span>৳{order.delivery_charge}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-gray-800">
                <span>Grand Total</span>
                <span className="text-amber-400 text-xl font-black">৳{order.total_amount}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to={`/order-track?order_number=${orderNumber}`}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-amber-400 to-yellow-400 hover:brightness-110 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Compass className="w-5 h-5" />
          <span>Track Order Progress</span>
        </Link>

        <button
          onClick={handlePrint}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-gray-300 bg-[#161822] hover:bg-[#202330] border border-gray-700 transition-colors flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>

        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-gray-300 hover:text-white transition-colors text-center"
        >
          Back to Home
        </Link>
      </div>

    </div>
  );
};

export default OrderSuccess;
