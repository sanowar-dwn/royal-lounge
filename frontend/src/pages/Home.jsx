import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { contentService } from '../services/orderService';
import { mockStore } from '../mock/mockStore';
import FoodCard from '../components/FoodCard';
import FoodModal from '../components/FoodModal';
import HeroSlider from '../components/HeroSlider';
import { getDishPlaceholder, getCategoryPlaceholder } from '../utils/placeholderImages';
import {
  ArrowRight,
  Sparkles,
  Tag,
  MapPin,
  ChevronRight,
  Check,
  Copy
} from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    tag: "Welcome to Royal Lounge Noakhali",
    title: "Indulge in Royal Artistry & Exquisite Flavors",
    subtitle: "Slow-cooked aromatic Dum Kacchi Biryani, smoking charcoal sizzlers, artisan smash burgers, and handcrafted mocktails in Maijdee Court.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Explore Food Menu", link: "/menu" },
    secondaryCta: { text: "View Shopping Cart", link: "/cart" }
  },
  {
    id: 2,
    tag: "Signature Mughlai Delicacy",
    title: "Authentic Dum Kacchi & Charcoal Kebabs",
    subtitle: "Prepared with aged dairy ghee, saffron-infused long grain basmati, and succulent tender baby mutton slow-cooked in sealed pots.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Order Dum Kacchi", link: "/menu?category=royal-biryani-kacchi" },
    secondaryCta: { text: "Browse All Items", link: "/menu" }
  },
  {
    id: 3,
    tag: "Chef's Sizzling Specials",
    title: "Smoking Hot Sizzlers & Master Steaks",
    subtitle: "Sizzling iron platters straight from the flames with wild mushroom reduction, sautéed butter vegetables, and garlic herb roasted baby potatoes.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Discover Sizzlers", link: "/menu?category=sizzlers-steaks" },
    secondaryCta: { text: "Table Reservation", link: "/contact" }
  },
  {
    id: 4,
    tag: "Artisan Gourmet Comfort",
    title: "Charbroiled Smash Burgers & Prawn Tempura",
    subtitle: "Double-smashed beef patties with molten cheddar, smoked chipotle glaze, and golden crispy tiger prawn tempura served piping hot.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Order Burgers & Starters", link: "/menu?category=burgers-sandwiches" },
    secondaryCta: { text: "Track Order Status", link: "/order-track" }
  }
];

const Home = () => {
  const [categories, setCategories] = useState(() => mockStore.getCategories());
  const [featuredFoods, setFeaturedFoods] = useState(() => mockStore.getFoods({ featured: 'true' }));
  const [gallery, setGallery] = useState(() => mockStore.getGallery());
  const [selectedFood, setSelectedFood] = useState(null);
  const [copiedCode, setCopiedCode] = useState('');
  const [galleryFilter, setGalleryFilter] = useState('All');

  useEffect(() => {
    productService.getCategories()
      .then(data => {
        if (data && data.length > 0) setCategories(data);
      })
      .catch(() => {});

    productService.getFoodItems({ featured: 'true' })
      .then(data => {
        if (data && data.length > 0) setFeaturedFoods(data);
      })
      .catch(() => {});

    contentService.getGallery()
      .then(data => {
        if (data && data.length > 0) setGallery(data);
      })
      .catch(() => {});
  }, []);

  const handleCopyCoupon = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const filteredGallery = galleryFilter === 'All'
    ? gallery
    : gallery.filter(item => item.tag?.toLowerCase() === galleryFilter.toLowerCase());

  return (
    <div className="space-y-10 pb-20">
      
      {/* 1. HERO BANNER DRAG SLIDER */}
      <HeroSlider slides={HERO_SLIDES} />

      {/* 2. POPULAR FOOD CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
              Explore Our Menu
            </span>
            <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-white mt-1">
              Popular Categories
            </h2>
          </div>
          <Link
            to="/menu"
            className="mt-3 sm:mt-0 text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.slug}`}
              className="group bg-[#13151f] hover:bg-[#1a1c29] border border-gray-800/80 hover:border-amber-500/40 rounded-2xl p-4 text-center transition-all duration-300 hover:shadow-lg flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-900 border-2 border-gray-800 group-hover:border-amber-400/80 transition-colors mb-3">
                <img
                  src={cat.image_url || cat.image || getCategoryPlaceholder(cat.slug)}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-white text-xs sm:text-sm font-semibold group-hover:text-amber-400 transition-colors line-clamp-1">
                {cat.name}
              </h3>
              <span className="text-[11px] text-gray-500 mt-0.5">
                {cat.items_count || 'Signature'} items
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. CHEF'S SPECIAL & FEATURED ITEMS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Handcrafted Masterpieces
            </span>
            <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-white mt-1">
              Chef’s Signature Dishes
            </h2>
          </div>
          <Link
            to="/menu?featured=true"
            className="mt-3 sm:mt-0 text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
          >
            <span>Browse All Specials</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredFoods.slice(0, 8).map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onSelect={(item) => setSelectedFood(item)}
            />
          ))}
        </div>
      </section>

      {/* 4. COUPON & SPECIAL OFFERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-amber-950/40 via-[#181922] to-amber-950/40 border border-amber-500/30 p-8 sm:p-12 overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            <div className="lg:col-span-2 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
                <Tag className="w-3.5 h-3.5" /> Exclusive Foodie Discounts
              </span>
              <h3 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white">
                Save on Every Order With Royal Coupons
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Enjoy flat discounts and percentage savings on your favorites. Use code at checkout!
              </p>
            </div>

            {/* Coupons Card */}
            <div className="space-y-3">
              {[
                { code: 'ROYAL10', desc: '10% OFF on orders over ৳500' },
                { code: 'WELCOME50', desc: '৳50 OFF for your first order' },
                { code: 'FEAST20', desc: '20% OFF on grand orders over ৳1200' },
              ].map((c) => (
                <div
                  key={c.code}
                  className="bg-[#12131b] border border-gray-700/80 hover:border-amber-400 p-3.5 rounded-xl flex items-center justify-between transition-colors"
                >
                  <div>
                    <span className="font-mono font-bold text-amber-400 text-base">{c.code}</span>
                    <p className="text-xs text-gray-400">{c.desc}</p>
                  </div>
                  <button
                    onClick={() => handleCopyCoupon(c.code)}
                    className="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-black transition-all text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    title="Copy coupon code"
                  >
                    {copiedCode === c.code ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. RESTAURANT STORY TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-2xl h-80 sm:h-96">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
              alt="Royal Lounge Culinary Art"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
              <div>
                <p className="text-amber-400 font-bold text-xs uppercase tracking-widest">Master Chefs</p>
                <p className="text-white text-lg font-bold">Uncompromising Quality & Culinary Passion</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
              The Royal Lounge Heritage
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white leading-snug">
              Elevating the Culinary Landscape in Noakhali
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Royal Lounge was born from a singular vision: to offer the citizens of Noakhali an unforgettable dining haven that rivals international standards. Every recipe has been refined through years of tradition, using secret spice blends, long-grain basmati, aged dairy ghee, and tender hand-selected cuts.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="border-l-2 border-amber-400 pl-4">
                <span className="font-['Cinzel'] text-2xl font-bold text-white">100%</span>
                <p className="text-xs text-gray-400">Pure Ghee & Fresh Meats</p>
              </div>
              <div className="border-l-2 border-amber-400 pl-4">
                <span className="font-['Cinzel'] text-2xl font-bold text-white">30-45m</span>
                <p className="text-xs text-gray-400">Speedy Doorstep Delivery</p>
              </div>
            </div>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#181923] hover:bg-[#222533] text-amber-400 text-sm font-semibold border border-gray-700 transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PHOTO GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
            Visual Experience
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white mt-1">
            Restaurant Gallery & Ambiance
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            A glimpse into our luxurious dining halls, VIP alcoves, and signature culinary presentations.
          </p>

          {/* Filter Pills */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {['All', 'Ambiance', 'Dishes', 'Drinks'].map((tab) => (
              <button
                key={tab}
                onClick={() => setGalleryFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  galleryFilter === tab
                    ? 'bg-amber-400 text-black shadow-md'
                    : 'bg-[#181923] text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {(filteredGallery.length > 0 ? filteredGallery : gallery).map((item, idx) => (
            <div
              key={item.id || idx}
              className="relative h-56 sm:h-64 rounded-2xl overflow-hidden group bg-gray-900 border border-gray-800"
            >
              <img
                src={item.image_url || item.image || getDishPlaceholder(item.title, item.tag)}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                    {item.tag || 'Royal Lounge'}
                  </span>
                  <p className="text-white text-sm font-semibold">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GOOGLE MAPS & LOCATION IN NOAKHALI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          
          <div className="p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Visit Us in Person
              </span>
              <h3 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-white">
                Find Royal Lounge in Maijdee Court
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Conveniently located on Hospital Road in the center of Maijdee Court, Noakhali. Ample parking, VIP seating, and cozy family cabins available.
              </p>
              <div className="space-y-2 pt-2 text-sm text-gray-400">
                <p><span className="text-white font-medium">Address:</span> Hospital Road, Maijdee Court, Noakhali - 3800</p>
                <p><span className="text-white font-medium">Call for Reservations:</span> +880 1812-345678</p>
                <p><span className="text-white font-medium">Daily Hours:</span> 11:00 AM – 11:30 PM</p>
              </div>
            </div>

            <div className="pt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-400 text-black text-sm font-bold shadow-md transition-colors cursor-pointer"
              >
                <span>Get Directions & Bookings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 min-h-[300px] bg-gray-900 relative">
            <iframe
              title="Royal Lounge Noakhali Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117366.19176378401!2d91.0305886!3d22.8711142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3754a5a54db5204b%3A0xe543b3d1796dcf9f!2sMaijdee%20Court%2C%20Noakhali!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd"
              className="w-full h-full border-0 filter grayscale-[40%] contrast-125"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* Selected Food Item Modal */}
      {selectedFood && (
        <FoodModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}

    </div>
  );
};

export default Home;
