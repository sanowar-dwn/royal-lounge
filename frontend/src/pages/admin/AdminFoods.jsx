import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { getDishPlaceholder } from '../../utils/placeholderImages';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Sparkles,
  Flame,
  Check,
  X,
  Upload,
  AlertCircle
} from 'lucide-react';

const AdminFoods = () => {
  const [foods, setFoods] = useState(() => mockStore.getAllFoodsAdmin());
  const [categories, setCategories] = useState(() => mockStore.getCategories());
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    discount_price: '',
    description: '',
    preparation_time: '20',
    calories: '',
    tags: '',
    is_available: true,
    is_featured: false,
    is_chef_special: false,
    is_spicy: false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadData = () => {
    Promise.all([adminService.getFoods(), adminService.getCategories()])
      .then(([fList, cList]) => {
        if (fList && fList.length > 0) setFoods(fList);
        else setFoods(mockStore.getAllFoodsAdmin());
        if (cList && cList.length > 0) setCategories(cList);
        else setCategories(mockStore.getCategories());
        setLoading(false);
      })
      .catch(() => {
        setFoods(mockStore.getAllFoodsAdmin());
        setCategories(mockStore.getCategories());
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setEditingFood(null);
    setFormData({
      name: '',
      category: categories[0]?.id || '',
      price: '',
      discount_price: '',
      description: '',
      preparation_time: '20',
      calories: '',
      tags: '',
      is_available: true,
      is_featured: false,
      is_chef_special: false,
      is_spicy: false,
    });
    setImageFile(null);
    setErrorMsg('');
    setShowModal(true);
  };

  const openEditModal = (food) => {
    setEditingFood(food);
    setFormData({
      name: food.name,
      category: food.category,
      price: food.price,
      discount_price: food.discount_price || '',
      description: food.description,
      preparation_time: food.preparation_time || 20,
      calories: food.calories || '',
      tags: food.tags || '',
      is_available: food.is_available,
      is_featured: food.is_featured,
      is_chef_special: food.is_chef_special,
      is_spicy: food.is_spicy,
    });
    setImageFile(null);
    setErrorMsg('');
    setShowModal(true);
  };

  const handleToggle = async (food, field) => {
    const newVal = !food[field];
    const updateData = new FormData();
    updateData.append(field, newVal);
    try {
      const updated = await adminService.updateFood(food.id, updateData);
      setFoods(foods.map(f => f.id === food.id ? { ...f, [field]: updated[field] } : f));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        await adminService.deleteFood(id);
        setFoods(foods.filter(f => f.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== '' && formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      if (editingFood) {
        await adminService.updateFood(editingFood.id, data);
      } else {
        await adminService.createFood(data);
      }
      setShowModal(false);
      loadData();
      setSaving(false);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to save food item. Please verify all inputs.');
      setSaving(false);
    }
  };

  const filteredFoods = foods.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    (f.category_details?.name && f.category_details.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
            Food Item Management
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Create, update, set prices, and control availability of all restaurant dishes.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Food Item
        </button>
      </div>

      {/* Search Input */}
      <div className="bg-[#13151f] border border-gray-800 rounded-2xl p-4">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by food name or category..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white placeholder-gray-500 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Food Items Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3.5 px-4">Item</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Available</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4">Special</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    <div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading dishes...
                  </td>
                </tr>
              ) : filteredFoods.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500">
                    No food items found.
                  </td>
                </tr>
              ) : (
                filteredFoods.map((f) => (
                  <tr key={f.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={f.image_url || f.image || getDishPlaceholder(f.name, f.category_details?.name)}
                          alt={f.name}
                          className="w-10 h-10 rounded-lg object-cover bg-gray-900 border border-gray-800 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-white">{f.name}</p>
                          <p className="text-[10px] text-gray-400 line-clamp-1 max-w-[200px]">{f.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300 font-medium">
                      {f.category_details?.name || 'Category'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-bold text-amber-400">৳{f.final_price || f.price}</span>
                        {f.discount_price && (
                          <span className="text-[10px] text-gray-500 line-through">৳{f.price}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggle(f, 'is_available')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${
                          f.is_available ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {f.is_available ? 'In Stock' : 'Sold Out'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggle(f, 'is_featured')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          f.is_featured ? 'bg-amber-400 text-black' : 'bg-gray-800 text-gray-500'
                        }`}
                      >
                        {f.is_featured ? 'Featured' : 'No'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggle(f, 'is_chef_special')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          f.is_chef_special ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-500'
                        }`}
                      >
                        {f.is_chef_special ? 'Special' : 'No'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(f)}
                          className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300"
                          title="Edit Item"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(f.id)}
                          className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-500/20 text-red-400"
                          title="Delete Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Food Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <h2 className="text-xl font-bold text-white">
                {editingFood ? 'Edit Food Item' : 'Add New Food Item'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Food Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Royal Special Mutton Kacchi"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Category <span className="text-amber-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Regular Price (৳) <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="450.00"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Discount Price (৳, Optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.discount_price}
                    onChange={(e) => setFormData({ ...formData, discount_price: e.target.value })}
                    placeholder="Leave empty if none"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Preparation Time (Minutes)
                  </label>
                  <input
                    type="number"
                    value={formData.preparation_time}
                    onChange={(e) => setFormData({ ...formData, preparation_time: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Calories (kcal, Optional)
                  </label>
                  <input
                    type="number"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    placeholder="850"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ingredients, preparation style, allergen notes..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Dish Photo (Optional Upload)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-400 file:text-black cursor-pointer"
                />
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_available}
                    onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                    className="rounded"
                  />
                  Available
                </label>

                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                    className="rounded"
                  />
                  Featured
                </label>

                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_chef_special}
                    onChange={(e) => setFormData({ ...formData, is_chef_special: e.target.checked })}
                    className="rounded"
                  />
                  Chef Special
                </label>

                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_spicy}
                    onChange={(e) => setFormData({ ...formData, is_spicy: e.target.checked })}
                    className="rounded"
                  />
                  Spicy
                </label>
              </div>

              <div className="pt-4 border-t border-gray-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 text-black text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Food Item'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminFoods;
