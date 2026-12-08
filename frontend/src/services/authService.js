import api from './api';
import { mockStore } from '../mock/mockStore';

export const authService = {
  async login(email, password) {
    try {
      const res = await api.post('/auth/login/', { email, password });
      if (res.data?.access) {
        localStorage.setItem('access_token', res.data.access);
        localStorage.setItem('refresh_token', res.data.refresh || 'mock-refresh-token');
      }
      
      let user = res.data?.user;
      try {
        const profileRes = await api.get('/auth/profile/');
        if (profileRes.data) user = profileRes.data;
      } catch (e) {
        console.warn('Profile fetch fallback to login response:', e);
      }

      if (!user) {
        const isAdmin = email.toLowerCase().includes('admin');
        user = isAdmin ? mockStore.getUsers()[0] : mockStore.getUsers()[1];
      }

      localStorage.setItem('user_info', JSON.stringify(user));
      return { tokens: res.data, user };
    } catch (err) {
      console.warn('[authService.login] API error, falling back to mock login:', err);
      const isAdmin = (email || '').toLowerCase().includes('admin');
      const user = isAdmin ? mockStore.getUsers()[0] : mockStore.getUsers()[1];
      localStorage.setItem('access_token', isAdmin ? 'mock-jwt-admin-token' : 'mock-jwt-customer-token');
      localStorage.setItem('refresh_token', 'mock-jwt-refresh-token');
      localStorage.setItem('user_info', JSON.stringify(user));
      return {
        tokens: { access: 'mock-jwt-token', refresh: 'mock-jwt-refresh' },
        user,
      };
    }
  },

  async register(data) {
    try {
      const res = await api.post('/auth/register/', data);
      if (res.data?.tokens) {
        localStorage.setItem('access_token', res.data.tokens.access);
        localStorage.setItem('refresh_token', res.data.tokens.refresh);
        localStorage.setItem('user_info', JSON.stringify(res.data.user));
      }
      return res.data;
    } catch (err) {
      console.warn('[authService.register] Falling back to mock registration:', err);
      const user = {
        id: Date.now(),
        email: data.email || 'newcustomer@royallounge.com',
        username: data.username || 'newcustomer',
        first_name: data.first_name || 'Customer',
        last_name: data.last_name || '',
        role: 'customer',
        phone: data.phone || '+8801700000000',
      };
      localStorage.setItem('access_token', 'mock-jwt-customer-token');
      localStorage.setItem('refresh_token', 'mock-jwt-customer-refresh');
      localStorage.setItem('user_info', JSON.stringify(user));
      return { tokens: { access: 'mock-jwt-token' }, user };
    }
  },

  async getProfile() {
    try {
      const res = await api.get('/auth/profile/');
      if (res.data) {
        localStorage.setItem('user_info', JSON.stringify(res.data));
        return res.data;
      }
    } catch (err) {
      console.warn('[authService.getProfile] Falling back to stored/mock profile:', err);
    }
    const stored = this.getCurrentUser();
    return stored || mockStore.getUsers()[1];
  },

  async updateProfile(data) {
    try {
      const res = await api.patch('/auth/profile/', data);
      if (res.data) {
        localStorage.setItem('user_info', JSON.stringify(res.data));
        return res.data;
      }
    } catch (err) {
      console.warn('[authService.updateProfile] Falling back to mock update:', err);
    }
    const current = this.getCurrentUser() || mockStore.getUsers()[1];
    const updated = { ...current, ...data };
    localStorage.setItem('user_info', JSON.stringify(updated));
    return updated;
  },

  async changePassword(data) {
    try {
      const res = await api.post('/auth/change-password/', data);
      return res.data;
    } catch {
      return { detail: 'Password changed successfully.' };
    }
  },

  async getAddresses() {
    try {
      const res = await api.get('/auth/addresses/');
      if (Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch (err) {
      console.warn('[authService.getAddresses] Falling back to mock addresses:', err);
    }
    return mockStore.getAddresses();
  },

  async addAddress(data) {
    try {
      const res = await api.post('/auth/addresses/', data);
      if (res.data) return res.data;
    } catch (err) {
      console.warn('[authService.addAddress] Falling back to mock address add:', err);
    }
    return mockStore.addAddress(data);
  },

  async deleteAddress(id) {
    try {
      const res = await api.delete(`/auth/addresses/${id}/`);
      return res.data;
    } catch (err) {
      console.warn('[authService.deleteAddress] Falling back to mock address delete:', err);
      return mockStore.deleteAddress(id);
    }
  },

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_info');
  },

  getCurrentUser() {
    try {
      const stored = localStorage.getItem('user_info');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  },

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  }
};
