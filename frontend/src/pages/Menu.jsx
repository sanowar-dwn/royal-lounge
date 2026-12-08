import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { mockStore } from '../mock/mockStore';
import FoodCard from '../components/FoodCard';
import FoodModal from '../components/FoodModal';
import { Search, Filter, Sparkles, Flame, CheckCircle, UtensilsCrossed } from 'lucide-react';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';

  const [categories, setCategories] = useState(() => mockStore.getCategories());
  const [foods, setFoods] = useState(() => mockStore.getFoods());
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySpecial, setOnlySpecial] = useState(false);
  const [onlySpicy, setOnlySpicy] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    productService.getCategories()
      .then(data => {
        if (data && data.length > 0) setCategories(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = {};
    if (categoryParam !== 'all') {
      params.category = categoryParam;
    }
    if (searchQuery.trim()) {
      params.search = searchQuery.trim();
    }
    if (onlySpecial) {
      params.chef_special = 'true';
    }

    productService.getFoodItems(params)
      .then(data => {
        if (data && data.length > 0) {
          setFoods(data);
        } else {
          setFoods(mockStore.getFoods(params));
        }
        setLoading(false);
      })
      .catch(() => {
        setFoods(mockStore.getFoods(params));
        setLoading(false);
      });
  }, [categoryParam, searchQuery, onlySpecial]);

  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  // Client-side quick filter for spicy if active
  const filteredFoods = foods.filter(item => {
    if (onlySpicy && !item.is_spicy) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#171926] via-[#1f2233] to-[#171926] border border-gray-800 p-8 sm:p-12 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
            <UtensilsCrossed className="w-4 h-4" /> Freshly Prepared For You
          </span>
          <h1 className="font-['Cinzel'] text-3xl sm:text-5xl font-bold text-white">
            Royal Culinary Menu
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Discover our rich repertoire of Mughlai Biryani, sizzling steaks, artisan gourmet burgers, tandoori skewers, and handcrafted desserts.
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#12141c] p-4 rounded-2xl border border-gray-800">
        
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, burgers, biryani..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 focus:border-amber-400 text-sm text-white placeholder-gray-400 focus:outline-hidden"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dietary Quick Filter Toggles */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setOnlySpecial(!onlySpecial)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 ${
              onlySpecial
                ? 'bg-amber-400 text-black shadow-md'
                : 'bg-[#1b1d28] text-gray-300 hover:text-white border border-gray-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Chef's Special
          </button>

          <button
            onClick={() => setOnlySpicy(!onlySpicy)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 ${
              onlySpicy
                ? 'bg-red-500 text-white shadow-md'
                : 'bg-[#1b1d28] text-gray-300 hover:text-white border border-gray-700'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-red-500" /> Spicy Items
          </button>
        </div>

      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => handleCategoryChange('all')}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0 ${
            categoryParam === 'all'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-black shadow-lg shadow-amber-500/20'
              : 'bg-[#141620] text-gray-300 hover:text-white hover:bg-[#1f2231] border border-gray-800'
          }`}
        >
          All Items
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0 ${
              categoryParam === cat.slug
                ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-black shadow-lg shadow-amber-500/20'
                : 'bg-[#141620] text-gray-300 hover:text-white hover:bg-[#1f2231] border border-gray-800'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-4 text-gray-400">
          <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm">Loading gourmet selections...</p>
        </div>
      ) : filteredFoods.length === 0 ? (
        <div className="py-20 text-center bg-[#13151f] rounded-3xl border border-gray-800 p-8 space-y-4">
          <UtensilsCrossed className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No dishes match your criteria</h3>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Try clearing your search query or selecting a different category.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              handleCategoryChange('all');
              setOnlySpecial(false);
              setOnlySpicy(false);
            }}
            className="px-5 py-2 rounded-xl bg-amber-400 text-black font-semibold text-sm hover:brightness-110"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onSelect={(item) => setSelectedFood(item)}
            />
          ))}
        </div>
      )}

      {/* Modal on Click */}
      {selectedFood && (
        <FoodModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}

    </div>
  );
};

export default Menu;
