import { mockStore } from './mockStore';

// Helper to normalize data from JSON string, Object, or FormData
function parsePayload(data) {
  if (!data) return {};
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    const obj = {};
    for (const [key, val] of data.entries()) {
      obj[key] = val;
    }
    return obj;
  }
  return data;
}

// Clean url by stripping API base or leading slashes
function cleanUrl(url = '') {
  let u = url;
  if (u.startsWith('/api/')) u = u.replace('/api/', '/');
  else if (u.startsWith('api/')) u = u.replace('api/', '/');
  if (!u.startsWith('/')) u = '/' + u;
  // Strip trailing query parameters
  return u.split('?')[0];
}

export function handleMockRequest(config) {
  const method = (config.method || 'get').toLowerCase();
  const url = cleanUrl(config.url);
  const data = parsePayload(config.data);
  const params = config.params || {};

  console.info(`[Mock API] Handled ${method.toUpperCase()} ${url}`, { params, data });

  // 1. Authentication
  if (url === '/auth/login/' && method === 'post') {
    const email = (data.email || '').toLowerCase().trim();
    const isAdmin = email.includes('admin');
    const user = {
      id: isAdmin ? 1 : 2,
      email: email || (isAdmin ? 'admin@royallounge.com' : 'customer@royallounge.com'),
      username: isAdmin ? 'admin' : 'customer',
      first_name: isAdmin ? 'Royal' : 'Tanjil',
      last_name: isAdmin ? 'Admin' : 'Ahmed',
      role: isAdmin ? 'admin' : 'customer',
      phone: isAdmin ? '+8801812345678' : '+8801712987654',
      is_staff: isAdmin,
      is_superuser: isAdmin,
    };
    return {
      access: isAdmin ? 'mock-jwt-admin-token' : 'mock-jwt-customer-token',
      refresh: 'mock-jwt-refresh-token',
      user,
    };
  }

  if (url === '/auth/register/' && method === 'post') {
    const user = {
      id: Date.now(),
      email: data.email || 'customer@royallounge.com',
      username: data.username || data.email?.split('@')[0] || 'customer',
      first_name: data.first_name || 'Customer',
      last_name: data.last_name || '',
      role: 'customer',
      phone: data.phone || '+8801700000000',
      is_staff: false,
    };
    return {
      tokens: {
        access: 'mock-jwt-customer-token',
        refresh: 'mock-jwt-customer-refresh',
      },
      user,
    };
  }

  if (url === '/auth/profile/') {
    if (method === 'get') {
      const stored = localStorage.getItem('user_info');
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {}
      }
      return {
        id: 2,
        email: 'customer@royallounge.com',
        username: 'tanjil',
        first_name: 'Tanjil',
        last_name: 'Ahmed',
        role: 'customer',
        phone: '+8801712987654',
      };
    }
    if (method === 'patch') {
      const stored = localStorage.getItem('user_info');
      let current = stored ? JSON.parse(stored) : {};
      const updated = { ...current, ...data };
      localStorage.setItem('user_info', JSON.stringify(updated));
      return updated;
    }
  }

  if (url === '/auth/change-password/' && method === 'post') {
    return { detail: 'Password updated successfully (Mock).' };
  }

  if (url === '/auth/addresses/') {
    if (method === 'get') return mockStore.getAddresses();
    if (method === 'post') return mockStore.addAddress(data);
  }

  if (url.startsWith('/auth/addresses/') && method === 'delete') {
    const id = url.split('/')[3];
    return mockStore.deleteAddress(id);
  }

  if (url === '/auth/admin/customers/' && method === 'get') {
    return mockStore.getCustomers();
  }

  // 2. Categories
  if (url === '/categories/' || url === '/categories/admin/') {
    if (method === 'get') return mockStore.getCategories();
    if (method === 'post') return mockStore.createCategory(data);
  }

  if (url.startsWith('/categories/admin/')) {
    const id = url.split('/')[3];
    if (method === 'patch') return mockStore.updateCategory(id, data);
    if (method === 'delete') return mockStore.deleteCategory(id);
  }

  // 3. Products
  if (url === '/products/') {
    if (method === 'get') return mockStore.getFoods(params);
  }

  if (url.startsWith('/products/item/')) {
    const slug = url.split('/')[3];
    return mockStore.getFoodDetail(slug);
  }

  if (url === '/products/admin/') {
    if (method === 'get') return mockStore.getAllFoodsAdmin();
    if (method === 'post') return mockStore.createFood(data);
  }

  if (url.startsWith('/products/admin/')) {
    const id = url.split('/')[3];
    if (method === 'patch') return mockStore.updateFood(id, data);
    if (method === 'delete') return mockStore.deleteFood(id);
  }

  // 4. Coupons
  if (url === '/coupons/validate/' && method === 'post') {
    return mockStore.validateCoupon(data.code, data.subtotal);
  }

  if (url === '/coupons/admin/') {
    if (method === 'get') return mockStore.getCoupons();
    if (method === 'post') return mockStore.createCoupon(data);
  }

  if (url.startsWith('/coupons/admin/')) {
    const id = url.split('/')[3];
    if (method === 'patch') return mockStore.updateCoupon(id, data);
    if (method === 'delete') return mockStore.deleteCoupon(id);
  }

  // 5. Deliveries
  if (url === '/deliveries/areas/' || url === '/deliveries/admin/areas/') {
    if (method === 'get') return mockStore.getDeliveryAreas();
    if (method === 'post') return mockStore.createDeliveryArea(data);
  }

  if (url.startsWith('/deliveries/admin/areas/')) {
    const id = url.split('/')[4];
    if (method === 'patch') return mockStore.updateDeliveryArea(id, data);
    if (method === 'delete') return mockStore.deleteDeliveryArea(id);
  }

  if (url === '/deliveries/settings/' || url === '/deliveries/admin/settings/') {
    if (method === 'get') return mockStore.getDeliverySettings();
    if (method === 'patch') return mockStore.updateDeliverySettings(data);
  }

  // 6. Orders
  if (url === '/orders/create/' && method === 'post') {
    return mockStore.createOrder(data);
  }

  if (url === '/orders/my-orders/' && method === 'get') {
    return mockStore.getMyOrders();
  }

  if (url.startsWith('/orders/my-orders/') && method === 'get') {
    const orderNumber = url.split('/')[3];
    return mockStore.getOrderDetail(orderNumber);
  }

  if (url === '/orders/track/' && method === 'post') {
    return mockStore.trackOrder(data.order_number, data.phone);
  }

  if (url === '/orders/admin/') {
    if (method === 'get') return mockStore.getOrders(params);
  }

  if (url.startsWith('/orders/admin/')) {
    const id = url.split('/')[3];
    if (method === 'get') return mockStore.getOrderDetail(id);
    if (method === 'patch') {
      if (data.order_status) return mockStore.updateOrderStatus(id, data.order_status);
      if (data.payment_status) return mockStore.updatePaymentStatus(id, data.payment_status);
      return mockStore.getOrderDetail(id);
    }
  }

  // 7. Content (Banners, Gallery, Info)
  if (url === '/content/banners/' || url === '/content/admin/banners/') {
    if (method === 'get') return mockStore.getBanners();
    if (method === 'post') return mockStore.createBanner(data);
  }

  if (url.startsWith('/content/admin/banners/')) {
    const id = url.split('/')[4];
    if (method === 'patch') return mockStore.updateBanner(id, data);
    if (method === 'delete') return mockStore.deleteBanner(id);
  }

  if (url === '/content/gallery/' || url === '/content/admin/gallery/') {
    if (method === 'get') return mockStore.getGallery();
    if (method === 'post') return mockStore.createGalleryImage(data);
  }

  if (url.startsWith('/content/admin/gallery/')) {
    const id = url.split('/')[4];
    if (method === 'delete') return mockStore.deleteGalleryImage(id);
  }

  if (url === '/content/info/' || url === '/content/admin/info/') {
    if (method === 'get') return mockStore.getRestaurantInfo();
    if (method === 'patch') return mockStore.updateRestaurantInfo(data);
  }

  // 8. Dashboard
  if (url === '/dashboard/overview/' && method === 'get') {
    return mockStore.getOverview();
  }

  if (url === '/dashboard/reports/' && method === 'get') {
    return mockStore.getReports();
  }

  // Catch-all fallback
  console.warn(`[Mock API] Unhandled route ${method.toUpperCase()} ${url}`);
  return { success: true };
}
