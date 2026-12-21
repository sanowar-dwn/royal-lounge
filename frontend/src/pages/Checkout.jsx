import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { deliveryService, orderService } from '../services/orderService';
import { authService } from '../services/authService';
import { mockStore } from '../mock/mockStore';
import {
  ShieldCheck,
  CreditCard,
  Banknote,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  AlertCircle,
  Truck,
  Check,
  User,
  Phone,
  Mail
} from 'lucide-react';

const Checkout = () => {
  const { user } = useAuth();
  const {
    cart,
    clearCart,
    subtotal,
    deliveryType,
    setDeliveryType,
    deliveryArea,
    setDeliveryArea,
    deliveryCharge,
    coupon,
    discountAmount,
    totalAmount
  } = useCart();

  const navigate = useNavigate();

  // Delivery Areas
  const [areas, setAreas] = useState(() => mockStore.getDeliveryAreas());
  const [savedAddresses, setSavedAddresses] = useState(() => mockStore.getAddresses());
  const [selectedAddressId, setSelectedAddressId] = useState('');

  // Form Fields
  const [customerName, setCustomerName] = useState(user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username : 'Tanjil Ahmed');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+8801712987654');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'customer@royallounge.com');
  const [deliveryAddress, setDeliveryAddress] = useState('House 14, Road 3, Housing Estate, Maijdee');
  const [deliveryAreaName, setDeliveryAreaName] = useState(deliveryArea?.name || 'Maijdee Court');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('ASAP (30-45 mins)');
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'sslcommerz'

  // State
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Load active delivery areas
    deliveryService.getDeliveryAreas()
      .then((data) => {
        if (data && data.length > 0) {
          setAreas(data);
          if (!deliveryArea) {
            setDeliveryArea(data[0]);
            setDeliveryAreaName(data[0].name);
          }
        }
      })
      .catch(() => {});

    // Load saved customer addresses if logged in
    if (user) {
      authService.getAddresses()
        .then((addrList) => {
          if (addrList && addrList.length > 0) {
            setSavedAddresses(addrList);
            const defaultAddr = addrList.find((a) => a.is_default) || addrList[0];
            if (defaultAddr) {
              setSelectedAddressId(defaultAddr.id);
              setDeliveryAddress(defaultAddr.address_line);
              setDeliveryAreaName(defaultAddr.area);
              if (defaultAddr.phone) setCustomerPhone(defaultAddr.phone);
              if (defaultAddr.recipient_name) setCustomerName(defaultAddr.recipient_name);
            }
          }
        })
        .catch(() => {});
    }
  }, [user]);

  // Update selected delivery area object in CartContext when area dropdown changes
  const handleAreaChange = (areaName) => {
    setDeliveryAreaName(areaName);
    const matched = areas.find((a) => a.name === areaName);
    if (matched) {
      setDeliveryArea(matched);
    }
  };

  const handleSelectSavedAddress = (id) => {
    setSelectedAddressId(id);
    const addr = savedAddresses.find((a) => a.id === parseInt(id));
    if (addr) {
      setDeliveryAddress(addr.address_line);
      setDeliveryAreaName(addr.area);
      handleAreaChange(addr.area);
      if (addr.phone) setCustomerPhone(addr.phone);
      if (addr.recipient_name) setCustomerName(addr.recipient_name);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.length < 10) {
      setErrorMsg('Please enter a valid phone number (e.g. 018XXXXXXXX).');
      return;
    }
    if (deliveryType === 'delivery') {
      if (!deliveryAddress.trim()) {
        setErrorMsg('Please provide a complete delivery street address.');
        return;
      }
      if (!deliveryAreaName) {
        setErrorMsg('Please select your delivery area in Noakhali.');
        return;
      }
    }

    if (cart.length === 0) {
      setErrorMsg('Your cart is empty. Please add items before checking out.');
      return;
    }

    setSubmitting(true);

    const payload = {
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      customer_email: customerEmail.trim(),
      delivery_type: deliveryType,
      delivery_address: deliveryType === 'delivery' ? deliveryAddress.trim() : 'Restaurant Pickup (Hospital Road, Maijdee)',
      delivery_area: deliveryType === 'delivery' ? deliveryAreaName : 'Pickup',
      delivery_instructions: deliveryInstructions.trim(),
      preferred_date: preferredDate || null,
      preferred_time_slot: preferredTimeSlot,
      coupon_code: coupon ? coupon.code : '',
      payment_method: paymentMethod,
      items: cart.map((item) => ({
        food_id: item.food_id,
        quantity: item.quantity
      }))
    };

    try {
      const res = await orderService.createOrder(payload);
      clearCart();

      // If SSLCOMMERZ gateway redirect URL returned
      if (res.payment_redirect_url) {
        window.location.href = res.payment_redirect_url;
      } else {
        navigate(`/order-success/${res.order.order_number}`);
      }
    } catch (err) {
      console.error('Order creation error:', err);
      const detail = err.response?.data?.detail ||
                     err.response?.data?.items ||
                     err.response?.data?.delivery_address ||
                     'Failed to create order. Please check all details and try again.';
      setErrorMsg(typeof detail === 'object' ? JSON.stringify(detail) : String(detail));
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-black/10 rounded-3xl p-10 space-y-4">
          <p className="text-[#202020]">Your cart is currently empty.</p>
          <Link to="/menu" className="inline-block px-6 py-2.5 rounded-xl bg-[#202020] text-white font-bold text-sm">
            Go to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
          Complete Your Order
        </h1>
        <p className="text-[#666666] text-sm mt-1">
          {user ? `Logged in as ${user.email}` : 'Guest Checkout • No registration required'}
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/50 text-red-300 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmitOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Columns: Delivery & Customer Info */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Step 1: Delivery Mode */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#6D7D5A]" /> 1. Select Order Type
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setDeliveryType('delivery')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    deliveryType === 'delivery'
                      ? 'bg-[#6D7D5A]/10 border-[#202020] text-[#000000] shadow-md'
                      : 'bg-[#F4ECE5] border-black/15 text-[#202020] hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">Home Delivery</span>
                    <Truck className="w-4 h-4 text-[#6D7D5A]" />
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    Delivered hot & fresh to your address in Noakhali.
                  </p>
                </div>

                <div
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    deliveryType === 'pickup'
                      ? 'bg-[#6D7D5A]/10 border-[#202020] text-[#000000] shadow-md'
                      : 'bg-[#F4ECE5] border-black/15 text-[#202020] hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">Restaurant Pickup (Free)</span>
                    <span className="text-[#4A563C] text-xs font-bold">৳0 FEE</span>
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    Pick up from Public Library Bhavan (4th Floor &amp; Rooftop), Town Hall More, Maizdee Court.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Customer Contact Details */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#6D7D5A]" /> 2. Customer Contact
                </h2>
                {!user && (
                  <span className="text-xs text-[#666666]">
                    Have an account? <Link to="/login" className="text-[#6D7D5A] font-semibold hover:underline">Log in</Link>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                    Full Name <span className="text-[#6D7D5A]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Tanjil Ahmed"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                    Phone Number <span className="text-[#6D7D5A]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 01812345678"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="For order confirmations & invoice receipt"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Delivery Address & Scheduling (Only if deliveryType === 'delivery') */}
            {deliveryType === 'delivery' && (
              <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#6D7D5A]" /> 3. Delivery Address & Scheduling
                </h2>

                {/* Saved Address Selector for Logged in Users */}
                {user && savedAddresses.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-[#666666] mb-1.5">
                      Select From Saved Addresses
                    </label>
                    <select
                      value={selectedAddressId}
                      onChange={(e) => handleSelectSavedAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    >
                      {savedAddresses.map((addr) => (
                        <option key={addr.id} value={addr.id}>
                          {addr.title} - {addr.address_line} ({addr.area})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                      Delivery Area in Noakhali <span className="text-[#6D7D5A]">*</span>
                    </label>
                    <select
                      required
                      value={deliveryAreaName}
                      onChange={(e) => handleAreaChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    >
                      {areas.map((a) => (
                        <option key={a.id} value={a.name}>
                          {a.name} (৳{a.charge !== null ? a.charge : 60}) - ~{a.estimated_minutes}m
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                      Delivery Time Slot
                    </label>
                    <select
                      value={preferredTimeSlot}
                      onChange={(e) => setPreferredTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:border-[#202020] focus:outline-hidden"
                    >
                      <option value="ASAP (30-45 mins)">ASAP (30-45 mins)</option>
                      <option value="Lunch: 1:00 PM - 2:00 PM">Lunch: 1:00 PM - 2:00 PM</option>
                      <option value="Lunch: 2:00 PM - 3:00 PM">Lunch: 2:00 PM - 3:00 PM</option>
                      <option value="Evening: 6:00 PM - 7:30 PM">Evening: 6:00 PM - 7:30 PM</option>
                      <option value="Dinner: 8:00 PM - 9:30 PM">Dinner: 8:00 PM - 9:30 PM</option>
                      <option value="Late Night: 9:30 PM - 11:00 PM">Late Night: 9:30 PM - 11:00 PM</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                      Detailed Street Address <span className="text-[#6D7D5A]">*</span>
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House/Apartment #, Road/Sector, Landmark (e.g. Near Maijdee Court Park)"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                      Delivery Instructions for Rider (Optional)
                    </label>
                    <input
                      type="text"
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      placeholder="e.g. Call when near, leave at security gate, 3rd floor"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Payment Method Selection */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#000000] flex items-center gap-2">
                <Banknote className="w-5 h-5 text-[#6D7D5A]" /> 4. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'bg-[#6D7D5A]/10 border-[#202020] text-[#000000] shadow-md'
                      : 'bg-[#F4ECE5] border-black/15 text-[#202020] hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">Cash on Delivery</span>
                    <Banknote className="w-5 h-5 text-[#6D7D5A]" />
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    Pay with cash when your food is delivered or during pickup.
                  </p>
                </div>

                {/* SSLCOMMERZ */}
                <div
                  onClick={() => setPaymentMethod('sslcommerz')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'sslcommerz'
                      ? 'bg-[#6D7D5A]/10 border-[#202020] text-[#000000] shadow-md'
                      : 'bg-[#F4ECE5] border-black/15 text-[#202020] hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">SSLCOMMERZ Gateway</span>
                    <CreditCard className="w-5 h-5 text-[#6D7D5A]" />
                  </div>
                  <p className="text-xs text-[#666666] mt-1">
                    Pay securely via bKash, Nagad, Rocket, Visa, Mastercard, or Internet Banking.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Order Review Summary */}
          <div className="space-y-6">
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4 sticky top-24">
              <h3 className="text-[#000000] font-bold text-lg border-b border-black/10 pb-3">
                Items in Order ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h3>

              {/* Items List Mini */}
              <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div key={item.food_id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-[#6D7D5A] font-bold">{item.quantity}x</span>
                      <span className="text-[#202020] line-clamp-1 max-w-[150px]">{item.name}</span>
                    </div>
                    <span className="text-[#000000] font-semibold">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-black/10 space-y-2 text-sm">
                <div className="flex justify-between text-[#666666]">
                  <span>Subtotal</span>
                  <span className="text-[#000000] font-semibold">৳{subtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#4A563C]">
                    <span>Coupon ({coupon?.code})</span>
                    <span>-৳{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#666666]">
                  <span>Delivery Charge</span>
                  <span className="text-[#000000] font-semibold">
                    {deliveryCharge === 0 ? <strong className="text-[#4A563C]">FREE</strong> : `৳${deliveryCharge}`}
                  </span>
                </div>

                <div className="pt-3 border-t border-black/10 flex justify-between items-baseline">
                  <span className="text-base font-bold text-[#000000]">Grand Total</span>
                  <span className="text-2xl font-black text-[#6D7D5A]">৳{totalAmount}</span>
                </div>
              </div>

              {/* Place Order CTA Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl font-bold text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:brightness-110 shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <span>Processing Your Order...</span>
                ) : (
                  <>
                    <span>Confirm & Place Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-[11px] text-[#666666] text-center flex items-center justify-center gap-1.5 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6D7D5A]" />
                <span>Safe & Secure SSLCOMMERZ checkout</span>
              </div>
            </div>
          </div>

        </div>
      </form>

    </div>
  );
};

export default Checkout;
