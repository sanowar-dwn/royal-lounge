import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  CheckCircle,
  AlertCircle,
  Truck,
  UtensilsCrossed
} from 'lucide-react';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryType,
    setDeliveryType,
    deliverySettings,
    deliveryCharge,
    coupon,
    couponError,
    couponLoading,
    applyCoupon,
    removeCoupon,
    discountAmount,
    totalAmount
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const ok = await applyCoupon(couponInput.trim());
      if (ok) setCouponInput('');
    }
  };

  const freeDeliveryThreshold = parseFloat(deliverySettings.free_delivery_threshold || 1200);
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-black/10 rounded-3xl p-12 max-w-lg mx-auto space-y-6">
          <div className="w-20 h-20 bg-[#6D7D5A]/10 text-[#6D7D5A] rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-[#000000]">Your Shopping Cart is Empty</h2>
          <p className="text-[#666666] text-sm">
            Looks like you haven't added any of our royal dishes yet. Explore our menu and treat yourself!
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#202020] text-white font-bold text-sm shadow-lg shadow-black/10 hover:brightness-110 transition-all"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Browse Full Menu</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
            Shopping Cart
          </h1>
          <p className="text-[#666666] text-sm mt-1">
            Review your dishes, apply coupons, and choose delivery options.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-red-700 hover:text-red-300 font-semibold self-start sm:self-auto flex items-center gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear Cart
        </button>
      </div>

      {/* Free Delivery Goal Bar */}
      {deliveryType === 'delivery' && (
        <div className="bg-white border border-black/10 rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
            <span className="text-[#202020] font-medium flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#6D7D5A]" />
              {remainingForFreeDelivery === 0 ? (
                <span className="text-[#4A563C] font-bold">🎉 Congratulations! You have unlocked FREE Delivery!</span>
              ) : (
                <span>Add <strong className="text-[#6D7D5A]">৳{remainingForFreeDelivery.toFixed(0)}</strong> more to get <strong>FREE Home Delivery</strong></span>
              )}
            </span>
            <span className="text-xs text-[#666666] font-bold">{freeDeliveryProgress.toFixed(0)}%</span>
          </div>
          <div className="w-full h-2 bg-[#EDE4DC] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#202020] transition-all duration-500 rounded-full"
              style={{ width: `${freeDeliveryProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Grid: Cart Items (Left) + Order Summary (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.food_id}
              className="bg-white border border-black/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover bg-[#EDE4DC] border border-black/10 shrink-0"
                />
                <div className="flex-1">
                  <span className="text-[10px] text-[#6D7D5A] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="text-[#000000] font-semibold text-base sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="text-[#6D7D5A] font-bold text-sm mt-0.5">
                    ৳{item.price} each
                  </p>
                </div>
              </div>

              {/* Quantity Controls & Line Total */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-black/10">
                <div className="flex items-center bg-[#EDE4DC] border border-black/15 rounded-xl px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.food_id, -1)}
                    className="p-1 text-[#666666] hover:text-black"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold text-[#000000]">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.food_id, 1)}
                    className="p-1 text-[#666666] hover:text-black"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[70px]">
                  <span className="text-[#000000] font-bold text-base sm:text-lg">
                    ৳{item.price * item.quantity}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.food_id)}
                  className="p-2 text-[#666666] hover:text-red-700 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Continue Shopping */}
          <div className="pt-2">
            <Link
              to="/menu"
              className="text-[#6D7D5A] hover:text-[#AD6D4C] text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <span>+ Add more dishes from the menu</span>
            </Link>
          </div>
        </div>

        {/* Order Summary & Coupon Card */}
        <div className="space-y-6">
          
          {/* Coupon Input Box */}
          <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-[#000000] font-semibold text-base flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#6D7D5A]" /> Have a Coupon?
            </h3>

            {coupon ? (
              <div className="p-3.5 rounded-xl bg-[#6D7D5A]/15 border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <span className="text-[#4A563C] font-bold text-sm">{coupon.code}</span>
                  <p className="text-xs text-[#202020] mt-0.5">
                    Saved ৳{discountAmount} ({coupon.discount_type === 'percentage' ? `${coupon.discount_value}%` : `৳${coupon.discount_value} flat`})
                  </p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-red-700 hover:text-red-300 font-semibold underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code (e.g. ROYAL10)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#EDE4DC] border border-black/15 text-sm text-[#000000] placeholder-[#666666] uppercase focus:border-[#202020] focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    disabled={couponLoading || !couponInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-[#EDE4DC] text-black disabled:text-[#666666] font-bold text-sm transition-colors"
                  >
                    {couponLoading ? 'Checking...' : 'Apply'}
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {couponError}
                  </p>
                )}
                <div className="flex items-center gap-2 text-[11px] text-[#666666] pt-1">
                  <span>Available codes:</span>
                  <button type="button" onClick={() => setCouponInput('ROYAL10')} className="text-[#6D7D5A] hover:underline">ROYAL10</button>
                  <span>•</span>
                  <button type="button" onClick={() => setCouponInput('WELCOME50')} className="text-[#6D7D5A] hover:underline">WELCOME50</button>
                </div>
              </form>
            )}
          </div>

          {/* Calculations Summary */}
          <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-[#000000] font-semibold text-base border-b border-black/10 pb-3">
              Order Summary
            </h3>

            {/* Delivery Type Option */}
            <div className="grid grid-cols-2 gap-2 bg-[#F4ECE5] p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setDeliveryType('delivery')}
                className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                  deliveryType === 'delivery'
                    ? 'bg-[#202020] text-white shadow-sm'
                    : 'text-[#666666] hover:text-black'
                }`}
              >
                Home Delivery
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType('pickup')}
                className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                  deliveryType === 'pickup'
                    ? 'bg-[#202020] text-white shadow-sm'
                    : 'text-[#666666] hover:text-black'
                }`}
              >
                Restaurant Pickup (Free)
              </button>
            </div>

            <div className="space-y-2.5 text-sm pt-2">
              <div className="flex items-center justify-between text-[#666666]">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="text-[#000000] font-semibold">৳{subtotal}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-[#4A563C]">
                  <span>Coupon Discount ({coupon?.code})</span>
                  <span>-৳{discountAmount}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-[#666666]">
                <span>
                  {deliveryType === 'delivery' ? 'Estimated Delivery' : 'Pickup Fee'}
                </span>
                <span className="text-[#000000] font-semibold">
                  {deliveryCharge === 0 ? (
                    <span className="text-[#4A563C] font-bold">FREE</span>
                  ) : (
                    `৳${deliveryCharge}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-black/10 flex items-baseline justify-between">
                <span className="text-base font-bold text-[#000000]">Total Amount</span>
                <span className="text-2xl font-black text-[#6D7D5A]">৳{totalAmount}</span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 rounded-xl font-bold text-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:brightness-110 shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;
