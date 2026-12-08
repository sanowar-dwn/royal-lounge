// High-resolution food photography placeholders matching dishes & categories
export const getDishPlaceholder = (name = '', category = '') => {
  const n = name.toLowerCase();
  const c = category.toLowerCase();

  if (n.includes('biryani') || n.includes('kacchi') || n.includes('tehari') || c.includes('biryani')) {
    return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop';
  }
  if (n.includes('burger') || c.includes('burger')) {
    return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop';
  }
  if (n.includes('steak') || n.includes('sizzl') || c.includes('sizzl') || c.includes('steak')) {
    return 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop';
  }
  if (n.includes('kebab') || n.includes('tandoori') || c.includes('tandoori') || c.includes('kebab')) {
    return 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=800&auto=format&fit=crop';
  }
  if (n.includes('prawn') || n.includes('tempura') || n.includes('wings') || n.includes('soup') || c.includes('starter')) {
    return 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=800&auto=format&fit=crop';
  }
  if (n.includes('brownie') || n.includes('firni') || n.includes('dessert') || n.includes('mocktail') || c.includes('dessert')) {
    return 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop';
  }
  return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop';
};

export const getCategoryPlaceholder = (slug = '') => {
  const s = slug.toLowerCase();
  if (s.includes('biryani')) {
    return 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop';
  }
  if (s.includes('burger')) {
    return 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop';
  }
  if (s.includes('sizzler') || s.includes('steak')) {
    return 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop';
  }
  if (s.includes('tandoori') || s.includes('kebab')) {
    return 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop';
  }
  if (s.includes('starter')) {
    return 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=600&auto=format&fit=crop';
  }
  if (s.includes('dessert') || s.includes('mocktail')) {
    return 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop';
  }
  return 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop';
};

export const getHeroBannerPlaceholder = (index = 0) => {
  const banners = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop', // Luxury Restaurant Ambiance
    'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop', // Sizzling Steak
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1600&auto=format&fit=crop', // Royal Biryani
  ];
  return banners[index % banners.length];
};
