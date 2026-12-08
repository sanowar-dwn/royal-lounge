import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { Plus, Trash2, Edit2, X, Percent, Tag, Check, AlertCircle } from 'lucide-react';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState(() => mockStore.getCoupons());
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    code: '',
    discount_type: 'percentage',
    discount_amount: '10',
    min_purchase: '500',
    max_discount: '',
    usage_limit: '500',
    is_active: true
  });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadCoupons = () => {
    adminService.getCoupons()
      .then(data => {
        if (data && data.length > 0) setCoupons(data);
        else setCoupons(mockStore.getCoupons());
        setLoading(false);
      })
      .catch(() => {
        setCoupons(mockStore.getCoupons());
        setLoading(false);
      });
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleToggle = async (c) => {
    try {
      const updated = await adminService.updateCoupon(c.id, { is_active: !c.is_active });
      setCoupons(coupons.map(item => item.id === c.id ? { ...item, is_active: updated.is_active } : item));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this coupon code?')) {
      try {
        await adminService.deleteCoupon(id);
        setCoupons(coupons.filter(c => c.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    const payload = {
      code: formData.code.trim().toUpperCase(),
      discount_type: formData.discount_type,
      discount_amount: parseFloat(formData.discount_amount),
      min_purchase: parseFloat(formData.min_purchase || 0),
      max_discount: formData.max_discount ? parseFloat(formData.max_discount) : null,
      usage_limit: formData.usage_limit ? parseInt(formData.usage_limit) : null,
      is_active: formData.is_active
    };

    try {
      await adminService.createCoupon(payload);
      setShowModal(false);
      loadCoupons();
      setSaving(false);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to create coupon. Ensure code is unique.');
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
            Coupon & Discount Management
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Create promotional codes, set purchase thresholds, and control discount caps.
          </p>
        </div>
        <button
          onClick={() => {
            setFormData({
              code: '',
              discount_type: 'percentage',
              discount_amount: '10',
              min_purchase: '500',
              max_discount: '',
              usage_limit: '500',
              is_active: true
            });
            setErrorMsg('');
            setShowModal(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Create Coupon
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3.5 px-4">Coupon Code</th>
                <th className="py-3.5 px-4">Discount Type</th>
                <th className="py-3.5 px-4">Value</th>
                <th className="py-3.5 px-4">Min Order</th>
                <th className="py-3.5 px-4">Max Cap</th>
                <th className="py-3.5 px-4">Used / Limit</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">Loading coupons...</td>
                </tr>
              ) : coupons.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">No coupons created yet.</td>
                </tr>
              ) : (
                coupons.map((c) => (
                  <tr key={c.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-amber-400 text-sm">
                      {c.code}
                    </td>
                    <td className="py-3 px-4 capitalize text-gray-300">
                      {c.discount_type}
                    </td>
                    <td className="py-3 px-4 font-bold text-white">
                      {c.discount_type === 'percentage' ? `${c.discount_amount}%` : `৳${c.discount_amount}`}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      ৳{c.min_purchase}
                    </td>
                    <td className="py-3 px-4 text-gray-400">
                      {c.max_discount ? `৳${c.max_discount}` : 'No Cap'}
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      {c.times_used} / {c.usage_limit || '∞'}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggle(c)}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          c.is_active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {c.is_active ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-500/20 text-red-400"
                        title="Delete Coupon"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-[#141620] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <h3 className="font-bold text-white text-base">Create Discount Coupon</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. FESTIVE20"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white uppercase focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Discount Type</label>
                  <select
                    value={formData.discount_type}
                    onChange={(e) => setFormData({ ...formData, discount_type: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-xs text-white focus:outline-hidden"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (৳)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Amount / % *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.discount_amount}
                    onChange={(e) => setFormData({ ...formData, discount_amount: e.target.value })}
                    placeholder="10"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Min Order Value (৳)</label>
                  <input
                    type="number"
                    value={formData.min_purchase}
                    onChange={(e) => setFormData({ ...formData, min_purchase: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Max Cap (৳, for %)</label>
                  <input
                    type="number"
                    value={formData.max_discount}
                    onChange={(e) => setFormData({ ...formData, max_discount: e.target.value })}
                    placeholder="e.g. 250"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Usage Limit</label>
                <input
                  type="number"
                  value={formData.usage_limit}
                  onChange={(e) => setFormData({ ...formData, usage_limit: e.target.value })}
                  placeholder="e.g. 500"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs text-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-amber-400 text-black text-xs font-bold"
                >
                  {saving ? 'Creating...' : 'Create Coupon'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminCoupons;
