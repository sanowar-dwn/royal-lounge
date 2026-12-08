import api from './api';
import { mockStore } from '../mock/mockStore';

export const orderService = {
  async createOrder(orderData) {
    try {
      const res = await api.post('/orders/create/', orderData);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[orderService.createOrder] Falling back to mock order creation:', err);
    }
    return mockStore.createOrder(orderData);
  },

  async getMyOrders() {
    try {
      const res = await api.get('/orders/my-orders/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[orderService.getMyOrders] Falling back to mock my orders:', err);
    }
    return mockStore.getMyOrders();
  },

  async getMyOrderDetail(orderNumber) {
    try {
      const res = await api.get(`/orders/my-orders/${orderNumber}/`);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[orderService.getMyOrderDetail] Falling back to mock order detail:', err);
    }
    return mockStore.getOrderDetail(orderNumber);
  },

  async trackOrder(orderNumber, phone) {
    try {
      const res = await api.post('/orders/track/', {
        order_number: orderNumber,
        phone: phone,
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[orderService.trackOrder] Falling back to mock track order:', err);
    }
    return mockStore.trackOrder(orderNumber, phone);
  },
};

export const couponService = {
  async validateCoupon(code, subtotal) {
    try {
      const res = await api.post('/coupons/validate/', {
        code,
        subtotal,
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[couponService.validateCoupon] Falling back to mock coupon validation:', err);
    }
    return mockStore.validateCoupon(code, subtotal);
  },
};

export const deliveryService = {
  async getDeliveryAreas() {
    try {
      const res = await api.get('/deliveries/areas/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[deliveryService.getDeliveryAreas] Falling back to mock delivery areas:', err);
    }
    return mockStore.getDeliveryAreas();
  },

  async getDeliverySettings() {
    try {
      const res = await api.get('/deliveries/settings/');
      if (res.data && Object.keys(res.data).length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[deliveryService.getDeliverySettings] Falling back to mock delivery settings:', err);
    }
    return mockStore.getDeliverySettings();
  },
};

export const contentService = {
  async getBanners() {
    try {
      const res = await api.get('/content/banners/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[contentService.getBanners] Falling back to mock banners:', err);
    }
    return mockStore.getBanners();
  },

  async getGallery() {
    try {
      const res = await api.get('/content/gallery/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[contentService.getGallery] Falling back to mock gallery:', err);
    }
    return mockStore.getGallery();
  },

  async getRestaurantInfo() {
    try {
      const res = await api.get('/content/info/');
      if (res.data && Object.keys(res.data).length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[contentService.getRestaurantInfo] Falling back to mock restaurant info:', err);
    }
    return mockStore.getRestaurantInfo();
  },
};
