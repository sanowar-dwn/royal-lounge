import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { getDishPlaceholder } from '../utils/placeholderImages';
import { X, Plus, Minus, ShoppingBag, Clock, Sparkles, Flame, Check } from 'lucide-react';

const FoodModal = ({ food, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!food) return null;

  const imgSrc = food.image_url || food.image || getDishPlaceholder(food.name, food.category_details?.name || '');
  const hasDiscount = food.discount_price && parseFloat(food.discount_price) > 0 && parseFloat(food.discount_price) < parseFloat(food.price);
  const unitPrice = hasDiscount ? parseFloat(food.discount_price) : parseFloat(food.price);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    if (!food.is_available) return;
    addToCart(food, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-xl bg-[#141620] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black text-gray-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gray-900">
          <img
            src={imgSrc}
            alt={food.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141620] via-transparent to-black/30" />

          {/* Badges */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            {food.is_chef_special && (
              <span className="flex items-center gap-1 bg-amber-500 text-black text-xs font-bold px-2.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" /> Chef's Special
              </span>
            )}
            {food.is_spicy && (
              <span className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                <Flame className="w-3.5 h-3.5" /> Spicy
              </span>
            )}
          </div>
        </div>

        {/* Modal Details */}
        <div className="p-6">
          <div className="flex items-center justify-between text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">
            <span>{food.category_details?.name || 'Signature Item'}</span>
            <span className="flex items-center gap-1 text-gray-400">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> {food.preparation_time || 20} mins prep
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">{food.name}</h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            {food.description || 'Masterfully prepared with royal seasonings, fresh premium cuts, and traditional perfection.'}
          </p>

          {/* Meta stats like calories and tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {food.calories && (
              <span className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-lg">
                🔥 {food.calories} kcal
              </span>
            )}
            {food.tags && food.tags.split(',').map((tag, i) => (
              <span key={i} className="text-xs px-3 py-1 bg-amber-500/10 text-amber-300 rounded-lg capitalize">
                #{tag.trim()}
              </span>
            ))}
          </div>

          {/* Price, Quantity, Add to Cart */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-800">
            <div>
              <p className="text-xs text-gray-400">Total Price</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-400">৳{totalPrice}</span>
                {hasDiscount && (
                  <span className="text-sm text-gray-500 line-through">
                    ৳{parseFloat(food.price) * quantity}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity and CTA */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center bg-[#1e202c] border border-gray-700 rounded-xl px-2 py-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 text-gray-400 hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-semibold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 text-gray-400 hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!food.is_available}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg ${
                  !food.is_available
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gradient-to-r from-amber-400 to-yellow-400 hover:brightness-110 text-black shadow-amber-500/20'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Order!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Order
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FoodModal;
