import api from './api';
import { mockStore } from '../mock/mockStore';

// Helper to convert FormData to object if needed for mockStore
function normalizePayload(data) {
  if (!data) return {};
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    const obj = {};
    for (const [key, value] of data.entries()) {
      obj[key] = value;
    }
    return obj;
  }
  return data;
}

export const adminService = {
  // Overview & Reports
  async getOverview() {
    try {
      const res = await api.get('/dashboard/overview/');
      if (res.data && res.data.kpis) return res.data;
    } catch (err) {
      console.warn('[adminService.getOverview] Falling back to mock overview:', err);
    }
    return mockStore.getOverview();
  },

  async getReports() {
    try {
      const res = await api.get('/dashboard/reports/');
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.getReports] Falling back to mock reports:', err);
    }
    return mockStore.getReports();
  },

  // Orders
  async getOrders(params = {}) {
    try {
      const res = await api.get('/orders/admin/', { params });
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getOrders] Falling back to mock orders:', err);
    }
    return mockStore.getOrders(params);
  },

  async getOrderDetail(id) {
    try {
      const res = await api.get(`/orders/admin/${id}/`);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.getOrderDetail] Falling back to mock order detail:', err);
    }
    return mockStore.getOrderDetail(id);
  },

  async updateOrderStatus(id, status) {
    try {
      const res = await api.patch(`/orders/admin/${id}/`, { order_status: status });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateOrderStatus] Falling back to mock update:', err);
    }
    return mockStore.updateOrderStatus(id, status);
  },

  async updatePaymentStatus(id, payment_status) {
    try {
      const res = await api.patch(`/orders/admin/${id}/`, { payment_status });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updatePaymentStatus] Falling back to mock payment status update:', err);
    }
    return mockStore.updatePaymentStatus(id, payment_status);
  },

  // Food Items
  async getFoods() {
    try {
      const res = await api.get('/products/admin/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getFoods] Falling back to mock foods:', err);
    }
    return mockStore.getAllFoodsAdmin();
  },

  async createFood(formData) {
    try {
      const res = await api.post('/products/admin/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createFood] Falling back to mock food create:', err);
    }
    return mockStore.createFood(normalizePayload(formData));
  },

  async updateFood(id, formData) {
    try {
      const res = await api.patch(`/products/admin/${id}/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateFood] Falling back to mock food update:', err);
    }
    return mockStore.updateFood(id, normalizePayload(formData));
  },

  async deleteFood(id) {
    try {
      const res = await api.delete(`/products/admin/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteFood] Falling back to mock food delete:', err);
      return mockStore.deleteFood(id);
    }
  },

  // Categories
  async getCategories() {
    try {
      const res = await api.get('/categories/admin/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getCategories] Falling back to mock categories:', err);
    }
    return mockStore.getCategories();
  },

  async createCategory(formData) {
    try {
      const res = await api.post('/categories/admin/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createCategory] Falling back to mock category create:', err);
    }
    return mockStore.createCategory(normalizePayload(formData));
  },

  async updateCategory(id, formData) {
    try {
      const res = await api.patch(`/categories/admin/${id}/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateCategory] Falling back to mock category update:', err);
    }
    return mockStore.updateCategory(id, normalizePayload(formData));
  },

  async deleteCategory(id) {
    try {
      const res = await api.delete(`/categories/admin/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteCategory] Falling back to mock category delete:', err);
      return mockStore.deleteCategory(id);
    }
  },

  // Coupons
  async getCoupons() {
    try {
      const res = await api.get('/coupons/admin/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getCoupons] Falling back to mock coupons:', err);
    }
    return mockStore.getCoupons();
  },

  async createCoupon(data) {
    try {
      const res = await api.post('/coupons/admin/', data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createCoupon] Falling back to mock coupon create:', err);
    }
    return mockStore.createCoupon(data);
  },

  async updateCoupon(id, data) {
    try {
      const res = await api.patch(`/coupons/admin/${id}/`, data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateCoupon] Falling back to mock coupon update:', err);
    }
    return mockStore.updateCoupon(id, data);
  },

  async deleteCoupon(id) {
    try {
      const res = await api.delete(`/coupons/admin/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteCoupon] Falling back to mock coupon delete:', err);
      return mockStore.deleteCoupon(id);
    }
  },

  // Delivery Areas & Settings
  async getDeliveryAreas() {
    try {
      const res = await api.get('/deliveries/admin/areas/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getDeliveryAreas] Falling back to mock areas:', err);
    }
    return mockStore.getDeliveryAreas();
  },

  async createDeliveryArea(data) {
    try {
      const res = await api.post('/deliveries/admin/areas/', data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createDeliveryArea] Falling back to mock area create:', err);
    }
    return mockStore.createDeliveryArea(data);
  },

  async updateDeliveryArea(id, data) {
    try {
      const res = await api.patch(`/deliveries/admin/areas/${id}/`, data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateDeliveryArea] Falling back to mock area update:', err);
    }
    return mockStore.updateDeliveryArea(id, data);
  },

  async deleteDeliveryArea(id) {
    try {
      const res = await api.delete(`/deliveries/admin/areas/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteDeliveryArea] Falling back to mock area delete:', err);
      return mockStore.deleteDeliveryArea(id);
    }
  },

  async getDeliverySettings() {
    try {
      const res = await api.get('/deliveries/admin/settings/');
      if (res.data && Object.keys(res.data).length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getDeliverySettings] Falling back to mock delivery settings:', err);
    }
    return mockStore.getDeliverySettings();
  },

  async updateDeliverySettings(data) {
    try {
      const res = await api.patch('/deliveries/admin/settings/', data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateDeliverySettings] Falling back to mock settings update:', err);
    }
    return mockStore.updateDeliverySettings(data);
  },

  // Customers
  async getCustomers() {
    try {
      const res = await api.get('/auth/admin/customers/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getCustomers] Falling back to mock customers:', err);
    }
    return mockStore.getCustomers();
  },

  // Content (Banners & Gallery)
  async getBanners() {
    try {
      const res = await api.get('/content/admin/banners/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getBanners] Falling back to mock banners:', err);
    }
    return mockStore.getBanners();
  },

  async createBanner(formData) {
    try {
      const res = await api.post('/content/admin/banners/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createBanner] Falling back to mock banner create:', err);
    }
    return mockStore.createBanner(normalizePayload(formData));
  },

  async updateBanner(id, formData) {
    try {
      const res = await api.patch(`/content/admin/banners/${id}/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateBanner] Falling back to mock banner update:', err);
    }
    return mockStore.updateBanner(id, normalizePayload(formData));
  },

  async deleteBanner(id) {
    try {
      const res = await api.delete(`/content/admin/banners/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteBanner] Falling back to mock banner delete:', err);
      return mockStore.deleteBanner(id);
    }
  },

  async getGallery() {
    try {
      const res = await api.get('/content/admin/gallery/');
      if (Array.isArray(res.data) && res.data.length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getGallery] Falling back to mock gallery:', err);
    }
    return mockStore.getGallery();
  },

  async createGalleryImage(formData) {
    try {
      const res = await api.post('/content/admin/gallery/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.createGalleryImage] Falling back to mock gallery create:', err);
    }
    return mockStore.createGalleryImage(normalizePayload(formData));
  },

  async deleteGalleryImage(id) {
    try {
      const res = await api.delete(`/content/admin/gallery/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[adminService.deleteGalleryImage] Falling back to mock gallery delete:', err);
      return mockStore.deleteGalleryImage(id);
    }
  },

  async getRestaurantInfo() {
    try {
      const res = await api.get('/content/admin/info/');
      if (res.data && Object.keys(res.data).length > 0) return res.data;
    } catch (err) {
      console.warn('[adminService.getRestaurantInfo] Falling back to mock restaurant info:', err);
    }
    return mockStore.getRestaurantInfo();
  },

  async updateRestaurantInfo(data) {
    try {
      const res = await api.patch('/content/admin/info/', data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[adminService.updateRestaurantInfo] Falling back to mock restaurant info update:', err);
    }
    return mockStore.updateRestaurantInfo(data);
  }
};
