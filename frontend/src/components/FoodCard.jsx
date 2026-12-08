import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { getDishPlaceholder } from '../utils/placeholderImages';
import { Plus, Check, Clock, Flame, Sparkles } from 'lucide-react';

const FoodCard = ({ food, onSelect }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const imgSrc = food.image_url || food.image || getDishPlaceholder(food.name, food.category_details?.name || '');
  const hasDiscount = food.discount_price && parseFloat(food.discount_price) > 0 && parseFloat(food.discount_price) < parseFloat(food.price);
  const currentPrice = hasDiscount ? parseFloat(food.discount_price) : parseFloat(food.price);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (!food.is_available) return;
    addToCart(food, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      onClick={() => onSelect && onSelect(food)}
      className="group bg-[#141620] hover:bg-[#1a1c29] border border-gray-800/80 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 flex flex-col cursor-pointer"
    >
      {/* Image Container with Badges */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-900">
        <img
          src={imgSrc}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141620] via-transparent to-black/30" />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {food.is_chef_special && (
            <span className="flex items-center gap-1 bg-amber-500/90 text-black text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shadow-sm backdrop-blur-sm">
              <Sparkles className="w-3 h-3" /> Chef's Special
            </span>
          )}
          {food.is_spicy && (
            <span className="flex items-center gap-1 bg-red-600/90 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full shadow-sm">
              <Flame className="w-3 h-3" /> Spicy
            </span>
          )}
        </div>

        {/* Prep Time Top Right */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-gray-300 text-[11px] font-medium px-2 py-1 rounded-lg flex items-center gap-1">
          <Clock className="w-3 h-3 text-amber-400" />
          {food.preparation_time || 20}m
        </div>

        {/* Sold out overlay */}
        {!food.is_available && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center">
            <span className="text-red-400 font-bold uppercase tracking-wider text-sm px-3 py-1 border border-red-500/30 rounded-lg bg-red-950/40">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-medium text-amber-400 uppercase tracking-wider mb-1">
            {food.category_details?.name || 'Chef Specialty'}
          </div>
          <h3 className="text-white font-semibold text-base sm:text-lg group-hover:text-amber-300 transition-colors line-clamp-1">
            {food.name}
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">
            {food.description || 'Prepared fresh with master techniques and royal spice blend.'}
          </p>
        </div>

        {/* Pricing and Action */}
        <div className="mt-4 pt-3 border-t border-gray-800/80 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-amber-400 font-bold text-lg sm:text-xl">
                ৳{currentPrice}
              </span>
              {hasDiscount && (
                <span className="text-gray-500 line-through text-xs sm:text-sm">
                  ৳{food.price}
                </span>
              )}
            </div>
          </div>

          {/* Quick Add Button */}
          {food.is_available ? (
            <button
              onClick={handleQuickAdd}
              className={`p-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-1 ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-500 hover:bg-amber-400 text-black shadow-md shadow-amber-500/20'
              }`}
              title="Add to Cart"
            >
              {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          ) : (
            <span className="text-xs text-gray-500">Unavailable</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
