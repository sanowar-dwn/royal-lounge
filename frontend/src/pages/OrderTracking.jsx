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
        <div className="w-14 h-14 bg-amber-500/10 text-amber-400 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
          <Compass className="w-7 h-7" />
        </div>
        <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white">
          Live Order Tracking
        </h1>
        <p className="text-gray-400 text-sm max-w-md mx-auto">
          Track the live kitchen and delivery status of your order in real-time.
        </p>
      </div>

      {/* Lookup Form */}
      <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-end">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Order ID / Number
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. RL-A1B2C3"
              className="w-full px-4 py-3 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white placeholder-gray-500 uppercase focus:border-amber-400 focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 01812345678"
              className="w-full px-4 py-3 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-1">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-amber-400 to-yellow-400 hover:brightness-110 shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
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
          <div className="mt-4 p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Live Tracking Result */}
      {order && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Order Header Summary */}
          <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xl font-bold text-amber-400">
                  #{order.order_number}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  order.order_status === 'delivered'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : order.order_status === 'cancelled'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                }`}>
                  {order.order_status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-gray-400 text-xs mt-1">
                Placed on {new Date(order.created_at).toLocaleString()} • {order.delivery_type === 'delivery' ? 'Home Delivery' : 'Pickup'}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-400">Payable Total</span>
              <p className="text-2xl font-black text-white">৳{order.total_amount}</p>
              <span className={`text-xs font-semibold uppercase ${order.payment_status === 'paid' ? 'text-emerald-400' : 'text-amber-400'}`}>
                {order.payment_method.toUpperCase()} • {order.payment_status}
              </span>
            </div>
          </div>

          {/* Visual Step-by-Step Pipeline */}
          {order.order_status === 'cancelled' ? (
            <div className="bg-red-950/20 border border-red-500/30 rounded-3xl p-8 text-center space-y-2">
              <XCircle className="w-12 h-12 text-red-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">This Order Was Cancelled</h3>
              <p className="text-gray-400 text-sm">
                If you have questions or need assistance, please call us directly at +880 1812-345678.
              </p>
            </div>
          ) : (
            <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-10 space-y-8">
              <h3 className="text-white font-bold text-base sm:text-lg">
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
                          ? 'bg-amber-400 text-black ring-4 ring-amber-400/20 animate-pulse shadow-lg shadow-amber-500/30'
                          : 'bg-[#1e202d] text-gray-500 border border-gray-700'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Step Text */}
                      <div className="space-y-1">
                        <h4 className={`text-sm font-bold ${
                          status === 'completed' || status === 'current' ? 'text-white' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed hidden sm:block">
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
            <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" /> Destination & Contact
              </h4>
              <div className="space-y-2 text-sm text-gray-300">
                <p><span className="text-gray-400">Recipient:</span> <strong className="text-white">{order.customer_name}</strong></p>
                <p><span className="text-gray-400">Phone:</span> {order.customer_phone}</p>
                <p><span className="text-gray-400">Area:</span> {order.delivery_area}</p>
                <p><span className="text-gray-400">Address:</span> {order.delivery_address}</p>
                {order.preferred_time_slot && (
                  <p><span className="text-gray-400">Time Slot:</span> {order.preferred_time_slot}</p>
                )}
                {order.delivery_instructions && (
                  <p><span className="text-gray-400">Instructions:</span> {order.delivery_instructions}</p>
                )}
              </div>
            </div>

            {/* Food Items Ordered */}
            <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">
                Order Items ({order.items?.length})
              </h4>
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-300">
                      <strong className="text-amber-400">{item.quantity}x</strong> {item.food_name}
                    </span>
                    <span className="text-white font-semibold">৳{item.total_price}</span>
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
