import React, { createContext, useContext, useState, useEffect } from 'react';
import { couponService } from '../services/orderService';
import { deliveryService } from '../services/orderService';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('royal_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deliveryType, setDeliveryType] = useState('delivery'); // 'delivery' or 'pickup'
  const [deliveryArea, setDeliveryArea] = useState(null);
  const [deliverySettings, setDeliverySettings] = useState({
    default_delivery_charge: 60,
    free_delivery_threshold: 1200,
    is_delivery_enabled: true
  });
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('royal_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    deliveryService.getDeliverySettings()
      .then(data => setDeliverySettings(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (food, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(item => item.food_id === food.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      } else {
        const unitPrice = parseFloat(food.final_price || food.price);
        return [
          ...prev,
          {
            food_id: food.id,
            name: food.name,
            price: unitPrice,
            image: food.image_url || food.image,
            category: food.category_details?.name || '',
            quantity: quantity
          }
        ];
      }
    });
  };

  const removeFromCart = (foodId) => {
    setCart(prev => prev.filter(item => item.food_id !== foodId));
  };

  const updateQuantity = (foodId, delta) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.food_id === foodId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
    setCouponError('');
  };

  // Subtotal
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Delivery charge calculation
  let deliveryCharge = 0;
  if (deliveryType === 'delivery') {
    if (subtotal >= parseFloat(deliverySettings.free_delivery_threshold || 1200)) {
      deliveryCharge = 0;
    } else if (deliveryArea && deliveryArea.charge !== null && deliveryArea.charge !== undefined) {
      deliveryCharge = parseFloat(deliveryArea.charge);
    } else {
      deliveryCharge = parseFloat(deliverySettings.default_delivery_charge || 60);
    }
  } else {
    deliveryCharge = 0;
  }

  // Revalidate coupon if subtotal changes
  const applyCoupon = async (code) => {
    if (!code || !code.trim()) {
      setCouponError('Please enter a coupon code.');
      return false;
    }
    setCouponLoading(true);
    setCouponError('');
    try {
      const res = await couponService.validateCoupon(code, subtotal);
      if (res.valid) {
        setCoupon({
          code: res.code,
          discount_amount: res.discount_amount,
          discount_type: res.discount_type,
          discount_value: res.discount_value,
          message: res.message
        });
        setCouponError('');
        setCouponLoading(false);
        return true;
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid or expired coupon code.';
      setCouponError(msg);
      setCoupon(null);
      setCouponLoading(false);
      return false;
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError('');
  };

  const discountAmount = coupon ? parseFloat(coupon.discount_amount || 0) : 0;
  const totalAmount = Math.max(0, subtotal - discountAmount + deliveryCharge);
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      subtotal,
      deliveryType,
      setDeliveryType,
      deliveryArea,
      setDeliveryArea,
      deliverySettings,
      deliveryCharge,
      coupon,
      couponError,
      couponLoading,
      applyCoupon,
      removeCoupon,
      discountAmount,
      totalAmount,
      totalItemsCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
