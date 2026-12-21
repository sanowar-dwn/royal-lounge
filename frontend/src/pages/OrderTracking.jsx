import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { orderService } from '../services/orderService';
import { mockStore } from '../mock/mockStore';
import {
  Compass,
  Search,
  CheckCircle2,
  Clock,
  ChefHat,
  Truck,
  Check,
  AlertCircle,
  XCircle,
  Phone,
  MapPin
} from 'lucide-react';

const ORDER_STEPS = [
  { key: 'pending', label: 'Order Received', desc: 'Awaiting confirmation from royal kitchen', icon: Clock },
  { key: 'confirmed', label: 'Order Confirmed', desc: 'Ingredients and cooking station prepped', icon: CheckCircle2 },
  { key: 'preparing', label: 'Cooking with Passion', desc: 'Chefs preparing authentic royal flavors', icon: ChefHat },
  { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Rider is on the way with your hot meal', icon: Truck },
  { key: 'delivered', label: 'Delivered', desc: 'Enjoy your royal feast!', icon: Check },
];

const OrderTracking = () => {
  const [searchParams] = useSearchParams();
  const initialOrderNumber = searchParams.get('order_number') || '';

  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [phone, setPhone] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialOrderNumber) {
      setOrderNumber(initialOrderNumber);
      orderService.trackOrder(initialOrderNumber, '')
        .then(data => {
          if (data) setOrder(data);
        })
        .catch(() => {});
    } else {
      // Auto load the first active mock order for instant tracking preview
      const sample = mockStore.getOrders()[0];
      if (sample) {
        setOrderNumber(sample.order_number);
        setPhone(sample.customer_phone);
        setOrder(sample);
      }
    }
  }, [initialOrderNumber]);

  const handleTrack = async (e) => {
    if (e) e.preventDefault();
    if (!orderNumber.trim()) {
      setErrorMsg('Please enter your Order ID (e.g. RL-XXXXXX).');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const data = await orderService.trackOrder(orderNumber.trim(), phone.trim());
      setOrder(data || mockStore.trackOrder(orderNumber.trim(), phone.trim()));
      setLoading(false);
    } catch (err) {
      const fallback = mockStore.trackOrder(orderNumber.trim(), phone.trim());
      if (fallback) {
        setOrder(fallback);
      } else {
        setErrorMsg('No matching order found. Please verify Order ID.');
        setOrder(null);
      }
      setLoading(false);
    }
  };

  const getStepStatus = (stepKey, currentStatus) => {
    if (currentStatus === 'cancelled') return 'cancelled';
    const statusOrder = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(stepKey);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="w-14 h-14 bg-[#6D7D5A]/10 text-[#6D7D5A] rounded-2xl flex items-center justify-center mx-auto border border-[#6D7D5A]/30">
          <Compass className="w-7 h-7" />
        </div>
        <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
          Live Order Tracking
        </h1>
        <p className="text-[#666666] text-sm max-w-md mx-auto">
          Track the live kitchen and delivery status of your order in real-time.
        </p>
      </div>

      {/* Lookup Form */}
      <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 shadow-xl">
        <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-end">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">
              Order ID / Number
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. RL-A1B2C3"
              className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] uppercase focus:border-[#202020] focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 01812345678"
              className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-1">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-white bg-[#202020] hover:brightness-110 shadow-md shadow-black/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Track</span>
                </>
              )}
            </button>
          </div>
        </form>

        {errorMsg && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Live Tracking Result */}
      {order && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Order Header Summary */}
          <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xl font-bold text-[#6D7D5A]">
                  #{order.order_number}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  order.order_status === 'delivered'
                    ? 'bg-emerald-500/20 text-[#4A563C] border border-emerald-500/40'
                    : order.order_status === 'cancelled'
                    ? 'bg-red-500/20 text-red-700 border border-red-500/40'
                    : 'bg-[#6D7D5A]/15 text-[#6D7D5A] border border-[#6D7D5A]/50'
                }`}>
                  {order.order_status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-[#666666] text-xs mt-1">
                Placed on {new Date(order.created_at).toLocaleString()} • {order.delivery_type === 'delivery' ? 'Home Delivery' : 'Pickup'}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-[#666666]">Payable Total</span>
              <p className="text-2xl font-black text-[#000000]">৳{order.total_amount}</p>
              <span className={`text-xs font-semibold uppercase ${order.payment_status === 'paid' ? 'text-[#4A563C]' : 'text-[#6D7D5A]'}`}>
                {order.payment_method.toUpperCase()} • {order.payment_status}
              </span>
            </div>
          </div>

          {/* Visual Step-by-Step Pipeline */}
          {order.order_status === 'cancelled' ? (
            <div className="bg-red-950/20 border border-red-200 rounded-3xl p-8 text-center space-y-2">
              <XCircle className="w-12 h-12 text-red-700 mx-auto" />
              <h3 className="text-lg font-bold text-[#000000]">This Order Was Cancelled</h3>
              <p className="text-[#666666] text-sm">
                If you have questions or need assistance, please call us directly at +880 1711-654678, +880 1829-977113, or 09655-665566.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-10 space-y-8">
              <h3 className="text-[#000000] font-bold text-base sm:text-lg">
                Current Kitchen & Delivery Progress
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
                {ORDER_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const status = getStepStatus(step.key, order.order_status);
                  
                  return (
                    <div key={step.key} className="flex md:flex-col items-center gap-4 text-left md:text-center relative">
                      
                      {/* Step Circle Icon */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                        status === 'completed'
                          ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                          : status === 'current'
                          ? 'bg-[#202020] text-white ring-4 ring-amber-400/20 animate-pulse shadow-lg shadow-amber-500/30'
                          : 'bg-[#EDE4DC] text-[#666666] border border-black/15'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Step Text */}
                      <div className="space-y-1">
                        <h4 className={`text-sm font-bold ${
                          status === 'completed' || status === 'current' ? 'text-[#000000]' : 'text-[#666666]'
                        }`}>
                          {step.label}
                        </h4>
                        <p className="text-xs text-[#666666] leading-relaxed hidden sm:block">
                          {step.desc}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Delivery & Items Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Delivery Details */}
            <div className="bg-white border border-black/10 rounded-3xl p-6 space-y-4">
              <h4 className="text-[#000000] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#6D7D5A]" /> Destination & Contact
              </h4>
              <div className="space-y-2 text-sm text-[#202020]">
                <p><span className="text-[#666666]">Recipient:</span> <strong className="text-[#000000]">{order.customer_name}</strong></p>
                <p><span className="text-[#666666]">Phone:</span> {order.customer_phone}</p>
                <p><span className="text-[#666666]">Area:</span> {order.delivery_area}</p>
                <p><span className="text-[#666666]">Address:</span> {order.delivery_address}</p>
                {order.preferred_time_slot && (
                  <p><span className="text-[#666666]">Time Slot:</span> {order.preferred_time_slot}</p>
                )}
                {order.delivery_instructions && (
                  <p><span className="text-[#666666]">Instructions:</span> {order.delivery_instructions}</p>
                )}
              </div>
            </div>

            {/* Food Items Ordered */}
            <div className="bg-white border border-black/10 rounded-3xl p-6 space-y-4">
              <h4 className="text-[#000000] font-bold text-sm uppercase tracking-wider">
                Order Items ({order.items?.length})
              </h4>
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[#202020]">
                      <strong className="text-[#6D7D5A]">{item.quantity}x</strong> {item.food_name}
                    </span>
                    <span className="text-[#000000] font-semibold">৳{item.total_price}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default OrderTracking;
