import api from './api';
import { mockStore } from '../mock/mockStore';

export const productService = {
  async getCategories() {
    try {
      const res = await api.get('/categories/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[productService.getCategories] Falling back to mock categories:', err);
    }
    return mockStore.getCategories();
  },

  async getFoodItems(params = {}) {
    try {
      const res = await api.get('/products/', { params });
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[productService.getFoodItems] Falling back to mock foods:', err);
    }
    return mockStore.getFoods(params);
  },

  async getFoodDetail(slug) {
    try {
      const res = await api.get(`/products/item/${slug}/`);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[productService.getFoodDetail] Falling back to mock food detail:', err);
    }
    return mockStore.getFoodDetail(slug);
  }
};
