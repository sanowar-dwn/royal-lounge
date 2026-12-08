import {
  INITIAL_CATEGORIES,
  INITIAL_FOODS,
  INITIAL_BANNERS,
  INITIAL_GALLERY,
  INITIAL_RESTAURANT_INFO,
  INITIAL_DELIVERY_SETTINGS,
  INITIAL_DELIVERY_AREAS,
  INITIAL_COUPONS,
  INITIAL_USERS,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
} from './mockData';

// Helper to safely load and cache items in localStorage
function getStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    if (item) {
      const parsed = JSON.parse(item);
      // If array and not empty, or object and has keys
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) return parsed;
    }
  } catch (e) {
    console.warn(`[MockStore] Error reading ${key} from localStorage:`, e);
  }
  // Save default
  try {
    localStorage.setItem(key, JSON.stringify(defaultValue));
  } catch {}
  return defaultValue;
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`[MockStore] Error writing ${key} to localStorage:`, e);
  }
}

export const mockStore = {
  // Categories
  getCategories() {
    return getStorage('royal_mock_categories', INITIAL_CATEGORIES);
  },
  saveCategories(cats) {
    setStorage('royal_mock_categories', cats);
  },
  createCategory(catData) {
    const cats = this.getCategories();
    const id = Date.now();
    const slug = (catData.name || 'new-category').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const newCat = {
      id,
      name: catData.name || 'New Category',
      slug,
      description: catData.description || '',
      display_order: parseInt(catData.display_order || cats.length + 1, 10),
      is_active: catData.is_active !== undefined ? Boolean(catData.is_active) : true,
      items_count: 0,
      image: catData.image || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
      image_url: catData.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
    };
    cats.push(newCat);
    this.saveCategories(cats);
    return newCat;
  },
  updateCategory(id, updates) {
    const cats = this.getCategories();
    const index = cats.findIndex((c) => String(c.id) === String(id));
    if (index > -1) {
      cats[index] = { ...cats[index], ...updates };
      this.saveCategories(cats);
      return cats[index];
    }
    return updates;
  },
  deleteCategory(id) {
    const cats = this.getCategories().filter((c) => String(c.id) !== String(id));
    this.saveCategories(cats);
    return { success: true };
  },

  // Food Items
  getFoods(params = {}) {
    let foods = getStorage('royal_mock_foods', INITIAL_FOODS);

    // Apply params filtering
    if (params.category && params.category !== 'all') {
      foods = foods.filter(
        (f) =>
          f.category_details?.slug === params.category ||
          String(f.category) === String(params.category)
      );
    }
    if (params.search && params.search.trim()) {
      const q = params.search.trim().toLowerCase();
      foods = foods.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          (f.tags && f.tags.toLowerCase().includes(q))
      );
    }
    if (params.featured === 'true' || params.featured === true) {
      foods = foods.filter((f) => f.is_featured);
    }
    if (params.chef_special === 'true' || params.chef_special === true) {
      foods = foods.filter((f) => f.is_chef_special);
    }
    if (params.spicy === 'true' || params.spicy === true) {
      foods = foods.filter((f) => f.is_spicy);
    }

    return foods;
  },
  getAllFoodsAdmin() {
    return getStorage('royal_mock_foods', INITIAL_FOODS);
  },
  saveFoods(foods) {
    setStorage('royal_mock_foods', foods);
  },
  getFoodDetail(slug) {
    const foods = this.getAllFoodsAdmin();
    return foods.find((f) => f.slug === slug || String(f.id) === String(slug)) || foods[0];
  },
  createFood(foodData) {
    const foods = this.getAllFoodsAdmin();
    const cats = this.getCategories();
    const id = Date.now();
    const slug = (foodData.name || 'dish').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const categoryObj = cats.find((c) => String(c.id) === String(foodData.category)) || cats[0];

    const priceNum = parseFloat(foodData.price || '0');
    const discountNum = foodData.discount_price ? parseFloat(foodData.discount_price) : null;
    const finalPrice = discountNum && discountNum > 0 ? discountNum : priceNum;

    const newFood = {
      id,
      name: foodData.name || 'Signature Special Dish',
      slug,
      category: categoryObj.id,
      category_details: { id: categoryObj.id, name: categoryObj.name, slug: categoryObj.slug },
      description: foodData.description || 'Prepared fresh with royal ingredients and spices.',
      price: priceNum.toFixed(2),
      discount_price: discountNum ? discountNum.toFixed(2) : null,
      final_price: finalPrice,
      is_available: foodData.is_available !== undefined ? Boolean(foodData.is_available) : true,
      is_featured: Boolean(foodData.is_featured),
      is_chef_special: Boolean(foodData.is_chef_special),
      is_spicy: Boolean(foodData.is_spicy),
      calories: parseInt(foodData.calories || '500', 10),
      preparation_time: parseInt(foodData.preparation_time || '20', 10),
      tags: foodData.tags || 'delicious, fresh',
      image: foodData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
      image_url: foodData.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
    };

    foods.unshift(newFood);
    this.saveFoods(foods);
    return newFood;
  },
  updateFood(id, updates) {
    const foods = this.getAllFoodsAdmin();
    const index = foods.findIndex((f) => String(f.id) === String(id));
    if (index > -1) {
      if (updates.category) {
        const cats = this.getCategories();
        const cat = cats.find((c) => String(c.id) === String(updates.category));
        if (cat) {
          updates.category_details = { id: cat.id, name: cat.name, slug: cat.slug };
        }
      }
      if (updates.price) {
        const p = parseFloat(updates.price);
        const d = updates.discount_price ? parseFloat(updates.discount_price) : null;
        updates.final_price = d && d > 0 ? d : p;
      }
      foods[index] = { ...foods[index], ...updates };
      this.saveFoods(foods);
      return foods[index];
    }
    return updates;
  },
  deleteFood(id) {
    const foods = this.getAllFoodsAdmin().filter((f) => String(f.id) !== String(id));
    this.saveFoods(foods);
    return { success: true };
  },

  // Coupons
  getCoupons() {
    return getStorage('royal_mock_coupons', INITIAL_COUPONS);
  },
  saveCoupons(coupons) {
    setStorage('royal_mock_coupons', coupons);
  },
  createCoupon(data) {
    const coupons = this.getCoupons();
    const newCoupon = {
      id: Date.now(),
      code: (data.code || '').toUpperCase().trim(),
      discount_type: data.discount_type || 'percentage',
      discount_amount: String(data.discount_amount || '10.00'),
      min_purchase: String(data.min_purchase || '0.00'),
      max_discount: data.max_discount ? String(data.max_discount) : null,
      usage_limit: parseInt(data.usage_limit || '100', 10),
      used_count: 0,
      is_active: data.is_active !== undefined ? Boolean(data.is_active) : true,
    };
    coupons.push(newCoupon);
    this.saveCoupons(coupons);
    return newCoupon;
  },
  updateCoupon(id, updates) {
    const coupons = this.getCoupons();
    const index = coupons.findIndex((c) => String(c.id) === String(id));
    if (index > -1) {
      coupons[index] = { ...coupons[index], ...updates };
      this.saveCoupons(coupons);
      return coupons[index];
    }
    return updates;
  },
  deleteCoupon(id) {
    const coupons = this.getCoupons().filter((c) => String(c.id) !== String(id));
    this.saveCoupons(coupons);
    return { success: true };
  },
  validateCoupon(code, subtotal) {
    const coupons = this.getCoupons();
    const c = coupons.find((item) => item.code.toUpperCase() === code.toUpperCase() && item.is_active);

    if (!c) {
      return { valid: false, message: 'Invalid or inactive coupon code.' };
    }

    const sub = parseFloat(subtotal || 0);
    const minP = parseFloat(c.min_purchase || 0);
    if (sub < minP) {
      return { valid: false, message: `Minimum order of ৳${minP} required to use coupon ${c.code}.` };
    }

    let discount = 0;
    const amount = parseFloat(c.discount_amount);
    if (c.discount_type === 'percentage') {
      discount = (sub * amount) / 100;
      if (c.max_discount) {
        discount = Math.min(discount, parseFloat(c.max_discount));
      }
    } else {
      discount = amount;
    }

    return {
      valid: true,
      code: c.code,
      discount_amount: discount.toFixed(2),
      discount_type: c.discount_type,
      discount_value: c.discount_amount,
      message: `Coupon ${c.code} applied successfully! You save ৳${discount.toFixed(0)}.`,
    };
  },

  // Delivery Settings & Areas
  getDeliverySettings() {
    return getStorage('royal_mock_delivery_settings', INITIAL_DELIVERY_SETTINGS);
  },
  saveDeliverySettings(settings) {
    setStorage('royal_mock_delivery_settings', settings);
  },
  updateDeliverySettings(updates) {
    const curr = this.getDeliverySettings();
    const merged = { ...curr, ...updates };
    this.saveDeliverySettings(merged);
    return merged;
  },

  getDeliveryAreas() {
    return getStorage('royal_mock_delivery_areas', INITIAL_DELIVERY_AREAS);
  },
  saveDeliveryAreas(areas) {
    setStorage('royal_mock_delivery_areas', areas);
  },
  createDeliveryArea(data) {
    const areas = this.getDeliveryAreas();
    const newArea = {
      id: Date.now(),
      name: data.name,
      charge: String(data.charge || '50.00'),
      estimated_minutes: parseInt(data.estimated_minutes || '30', 10),
      is_active: data.is_active !== undefined ? Boolean(data.is_active) : true,
    };
    areas.push(newArea);
    this.saveDeliveryAreas(areas);
    return newArea;
  },
  updateDeliveryArea(id, updates) {
    const areas = this.getDeliveryAreas();
    const index = areas.findIndex((a) => String(a.id) === String(id));
    if (index > -1) {
      areas[index] = { ...areas[index], ...updates };
      this.saveDeliveryAreas(areas);
      return areas[index];
    }
    return updates;
  },
  deleteDeliveryArea(id) {
    const areas = this.getDeliveryAreas().filter((a) => String(a.id) !== String(id));
    this.saveDeliveryAreas(areas);
    return { success: true };
  },

  // Banners & Gallery & Info
  getBanners() {
    return getStorage('royal_mock_banners', INITIAL_BANNERS);
  },
  saveBanners(banners) {
    setStorage('royal_mock_banners', banners);
  },
  createBanner(data) {
    const banners = this.getBanners();
    const newBanner = {
      id: Date.now(),
      title: data.title,
      subtitle: data.subtitle || '',
      badge: data.badge || '',
      cta_text: data.cta_text || 'View Menu',
      cta_link: data.cta_link || '/menu',
      display_order: parseInt(data.display_order || banners.length + 1, 10),
      is_active: data.is_active !== undefined ? Boolean(data.is_active) : true,
      image: data.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
    };
    banners.push(newBanner);
    this.saveBanners(banners);
    return newBanner;
  },
  updateBanner(id, updates) {
    const banners = this.getBanners();
    const index = banners.findIndex((b) => String(b.id) === String(id));
    if (index > -1) {
      banners[index] = { ...banners[index], ...updates };
      this.saveBanners(banners);
      return banners[index];
    }
    return updates;
  },
  deleteBanner(id) {
    const banners = this.getBanners().filter((b) => String(b.id) !== String(id));
    this.saveBanners(banners);
    return { success: true };
  },

  getGallery() {
    return getStorage('royal_mock_gallery', INITIAL_GALLERY);
  },
  saveGallery(gallery) {
    setStorage('royal_mock_gallery', gallery);
  },
  createGalleryImage(data) {
    const gallery = this.getGallery();
    const newImage = {
      id: Date.now(),
      title: data.title || 'Royal Lounge Showcase',
      tag: data.tag || 'Ambiance',
      display_order: parseInt(data.display_order || gallery.length + 1, 10),
      is_active: true,
      image: data.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    };
    gallery.push(newImage);
    this.saveGallery(gallery);
    return newImage;
  },
  deleteGalleryImage(id) {
    const gallery = this.getGallery().filter((g) => String(g.id) !== String(id));
    this.saveGallery(gallery);
    return { success: true };
  },

  getRestaurantInfo() {
    return getStorage('royal_mock_restaurant_info', INITIAL_RESTAURANT_INFO);
  },
  saveRestaurantInfo(info) {
    setStorage('royal_mock_restaurant_info', info);
  },
  updateRestaurantInfo(updates) {
    const curr = this.getRestaurantInfo();
    const merged = { ...curr, ...updates };
    this.saveRestaurantInfo(merged);
    return merged;
  },

  // Auth & Addresses
  getUsers() {
    return getStorage('royal_mock_users', INITIAL_USERS);
  },
  saveUsers(users) {
    setStorage('royal_mock_users', users);
  },
  getAddresses() {
    return getStorage('royal_mock_addresses', INITIAL_ADDRESSES);
  },
  saveAddresses(addresses) {
    setStorage('royal_mock_addresses', addresses);
  },
  addAddress(data) {
    const addresses = this.getAddresses();
    const newAddr = {
      id: Date.now(),
      user: 2,
      title: data.title || 'Home',
      recipient_name: data.recipient_name || 'Customer',
      phone: data.phone || '',
      address_line: data.address_line || '',
      area: data.area || 'Maijdee Court',
      delivery_instructions: data.delivery_instructions || '',
      is_default: Boolean(data.is_default),
    };
    if (newAddr.is_default) {
      addresses.forEach((a) => (a.is_default = false));
    }
    addresses.unshift(newAddr);
    this.saveAddresses(addresses);
    return newAddr;
  },
  deleteAddress(id) {
    const addresses = this.getAddresses().filter((a) => String(a.id) !== String(id));
    this.saveAddresses(addresses);
    return { success: true };
  },

  // Customers (for Admin)
  getCustomers() {
    return getStorage('royal_mock_customers', INITIAL_CUSTOMERS);
  },

  // Orders
  getOrders(params = {}) {
    let orders = getStorage('royal_mock_orders', INITIAL_ORDERS);

    if (params.status && params.status !== 'all') {
      orders = orders.filter((o) => o.order_status === params.status);
    }
    if (params.payment_status && params.payment_status !== 'all') {
      orders = orders.filter((o) => o.payment_status === params.payment_status);
    }
    if (params.search && params.search.trim()) {
      const q = params.search.trim().toLowerCase();
      orders = orders.filter(
        (o) =>
          o.order_number.toLowerCase().includes(q) ||
          o.customer_name.toLowerCase().includes(q) ||
          o.customer_phone.includes(q)
      );
    }

    return orders;
  },
  getMyOrders() {
    // Return customer orders
    const orders = getStorage('royal_mock_orders', INITIAL_ORDERS);
    return orders;
  },
  saveOrders(orders) {
    setStorage('royal_mock_orders', orders);
  },
  getOrderDetail(idOrNumber) {
    const orders = this.getOrders();
    return orders.find((o) => String(o.id) === String(idOrNumber) || o.order_number === String(idOrNumber)) || orders[0];
  },
  createOrder(orderPayload) {
    const orders = this.getOrders();
    const foods = this.getAllFoodsAdmin();
    const settings = this.getDeliverySettings();

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `RL-${randomSuffix}`;

    // Calculate items
    let subtotal = 0;
    const items = (orderPayload.items || []).map((item, idx) => {
      const food = foods.find((f) => String(f.id) === String(item.food_id)) || {
        name: 'Royal Signature Dish',
        price: '350.00',
        final_price: 350.00,
        image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
      };
      const price = parseFloat(food.final_price || food.price || '350');
      const qty = parseInt(item.quantity || '1', 10);
      const totalItem = price * qty;
      subtotal += totalItem;

      return {
        id: Date.now() + idx,
        food_id: item.food_id,
        food_name: food.name,
        quantity: qty,
        price: price.toFixed(2),
        total_price: totalItem.toFixed(2),
        image: food.image_url || food.image,
      };
    });

    let discountAmount = 0;
    if (orderPayload.coupon_code) {
      const couponRes = this.validateCoupon(orderPayload.coupon_code, subtotal);
      if (couponRes.valid) {
        discountAmount = parseFloat(couponRes.discount_amount);
      }
    }

    let deliveryCharge = 0;
    if (orderPayload.delivery_type === 'delivery') {
      if (subtotal >= parseFloat(settings.free_delivery_threshold || 1200)) {
        deliveryCharge = 0;
      } else {
        const area = this.getDeliveryAreas().find((a) => a.name === orderPayload.delivery_area);
        deliveryCharge = area ? parseFloat(area.charge) : parseFloat(settings.default_delivery_charge || 60);
      }
    }

    const totalAmount = Math.max(0, subtotal - discountAmount + deliveryCharge);

    const newOrder = {
      id: Date.now(),
      order_number: orderNumber,
      customer_name: orderPayload.customer_name || 'Valued Customer',
      customer_phone: orderPayload.customer_phone || '+8801812345678',
      customer_email: orderPayload.customer_email || 'guest@royallounge.com',
      delivery_type: orderPayload.delivery_type || 'delivery',
      delivery_address: orderPayload.delivery_address || 'Maijdee Court, Noakhali',
      delivery_area: orderPayload.delivery_area || 'Maijdee Court',
      delivery_instructions: orderPayload.delivery_instructions || '',
      preferred_date: orderPayload.preferred_date || 'Today',
      preferred_time_slot: orderPayload.preferred_time_slot || 'ASAP (30-45 mins)',
      coupon_code: orderPayload.coupon_code || '',
      discount_amount: discountAmount.toFixed(2),
      delivery_charge: deliveryCharge.toFixed(2),
      subtotal: subtotal.toFixed(2),
      total_amount: totalAmount.toFixed(2),
      payment_method: orderPayload.payment_method || 'cod',
      payment_status: orderPayload.payment_method === 'sslcommerz' ? 'paid' : 'unpaid',
      order_status: 'pending',
      estimated_delivery: '30-40 mins',
      created_at: new Date().toISOString(),
      items,
    };

    orders.unshift(newOrder);
    this.saveOrders(orders);

    return {
      order: newOrder,
      message: 'Order placed successfully!',
    };
  },
  updateOrderStatus(id, status) {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => String(o.id) === String(id));
    if (index > -1) {
      orders[index].order_status = status;
      this.saveOrders(orders);
      return orders[index];
    }
    return { order_status: status };
  },
  updatePaymentStatus(id, payment_status) {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => String(o.id) === String(id));
    if (index > -1) {
      orders[index].payment_status = payment_status;
      this.saveOrders(orders);
      return orders[index];
    }
    return { payment_status };
  },
  trackOrder(orderNumber, phone = '') {
    const orders = this.getOrders();
    const cleanNum = (orderNumber || '').trim().toUpperCase();
    const cleanPhone = (phone || '').trim();

    let matched = orders.find((o) => o.order_number.toUpperCase() === cleanNum);

    if (!matched && cleanPhone) {
      matched = orders.find((o) => o.customer_phone.includes(cleanPhone));
    }

    if (!matched) {
      // If none found with exact number, return the most recent active order as fallback demo
      matched = orders[0] || INITIAL_ORDERS[0];
    }

    return matched;
  },

  // Admin Dashboard Overview & Reports
  getOverview() {
    const orders = this.getOrders();
    const foods = this.getAllFoodsAdmin();
    const customers = this.getCustomers();

    const totalSales = orders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);
    const todaySales = Math.round(totalSales * 0.18);
    const pendingOrders = orders.filter((o) => o.order_status === 'pending').length;

    const recentOrders = orders.slice(0, 6);

    const topSelling = [
      { id: 1, food_name: 'Royal Special Mutton Kacchi Biryani', total_quantity: 148, total_revenue: 62160 },
      { id: 7, food_name: 'The Royal Crown Beef Burger', total_quantity: 112, total_revenue: 40320 },
      { id: 10, food_name: 'Royal Sizzling Chicken Steak Platter', total_quantity: 94, total_revenue: 42300 },
      { id: 4, food_name: 'Crispy Golden Prawn Tempura', total_quantity: 86, total_revenue: 32680 },
    ];

    const salesChart = [
      { date: 'Nov 8', sales: 16500 },
      { date: 'Nov 9', sales: 18200 },
      { date: 'Nov 10', sales: 21400 },
      { date: 'Nov 11', sales: 19800 },
      { date: 'Nov 12', sales: 22600 },
      { date: 'Nov 13', sales: 24500 },
      { date: 'Nov 14', sales: todaySales },
    ];

    return {
      kpis: {
        total_sales: Math.round(totalSales) || 148500,
        today_sales: todaySales || 12840,
        total_orders: orders.length || 142,
        today_orders: 18,
        total_customers: customers.length + 59,
        total_foods: foods.length,
        pending_orders: pendingOrders || 3,
      },
      recent_orders: recentOrders,
      top_selling: topSelling,
      sales_chart: salesChart,
    };
  },

  getReports() {
    const orders = this.getOrders();

    const statusCounts = {};
    orders.forEach((o) => {
      const st = o.order_status;
      if (!statusCounts[st]) statusCounts[st] = { count: 0, total_val: 0 };
      statusCounts[st].count += 1;
      statusCounts[st].total_val += parseFloat(o.total_amount || 0);
    });

    const statusSummary = Object.keys(statusCounts).map((k) => ({
      order_status: k,
      count: statusCounts[k].count,
      total_val: Math.round(statusCounts[k].total_val),
    }));

    if (statusSummary.length === 0) {
      statusSummary.push(
        { order_status: 'delivered', count: 98, total_val: 102400 },
        { order_status: 'preparing', count: 3, total_val: 3450 },
        { order_status: 'out_for_delivery', count: 2, total_val: 2180 },
        { order_status: 'confirmed', count: 4, total_val: 4200 },
        { order_status: 'pending', count: 3, total_val: 2850 }
      );
    }

    const paymentSummary = [
      { payment_method: 'cod', count: 88, total_val: 89200 },
      { payment_method: 'sslcommerz', count: 54, total_val: 59300 },
    ];

    const bestSellers = [
      { food_name: 'Royal Special Mutton Kacchi Biryani', total_quantity: 148, total_revenue: 62160 },
      { food_name: 'The Royal Crown Beef Burger', total_quantity: 112, total_revenue: 40320 },
      { food_name: 'Royal Sizzling Chicken Steak Platter', total_quantity: 94, total_revenue: 42300 },
      { food_name: 'Crispy Golden Prawn Tempura', total_quantity: 86, total_revenue: 32680 },
      { food_name: 'Charcoal Tandoori Chicken (Full)', total_quantity: 65, total_revenue: 27300 },
      { food_name: 'Royal Sizzling Brownie with Ice Cream', total_quantity: 58, total_revenue: 13920 },
    ];

    return {
      status_summary: statusSummary,
      payment_summary: paymentSummary,
      best_sellers: bestSellers,
    };
  },
};
