import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { Plus, Trash2, Edit2, X, Truck, DollarSign, Check, Settings } from 'lucide-react';

const AdminDelivery = () => {
  const [areas, setAreas] = useState(() => mockStore.getDeliveryAreas());
  const [settings, setSettings] = useState(() => mockStore.getDeliverySettings());
  const [loading, setLoading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Area Modal
  const [showAreaModal, setShowAreaModal] = useState(false);
  const [editingArea, setEditingArea] = useState(null);
  const [areaForm, setAreaForm] = useState({
    name: '',
    charge: '',
    estimated_minutes: '30',
    is_active: true
  });

  const loadData = () => {
    Promise.all([adminService.getDeliveryAreas(), adminService.getDeliverySettings()])
      .then(([areasData, settingsData]) => {
        if (areasData && areasData.length > 0) setAreas(areasData);
        else setAreas(mockStore.getDeliveryAreas());
        if (settingsData && Object.keys(settingsData).length > 0) setSettings(settingsData);
        else setSettings(mockStore.getDeliverySettings());
        setLoading(false);
      })
      .catch(() => {
        setAreas(mockStore.getDeliveryAreas());
        setSettings(mockStore.getDeliverySettings());
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const updated = await adminService.updateDeliverySettings(settings);
      setSettings(updated);
      setSavingSettings(false);
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 3000);
    } catch (err) {
      console.error(err);
      setSavingSettings(false);
    }
  };

  const handleToggleArea = async (area) => {
    try {
      const updated = await adminService.updateDeliveryArea(area.id, { is_active: !area.is_active });
      setAreas(areas.map(a => a.id === area.id ? { ...a, is_active: updated.is_active } : a));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteArea = async (id) => {
    if (window.confirm('Delete this delivery area?')) {
      try {
        await adminService.deleteDeliveryArea(id);
        setAreas(areas.filter(a => a.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleAreaSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: areaForm.name.trim(),
      charge: areaForm.charge ? parseFloat(areaForm.charge) : null,
      estimated_minutes: parseInt(areaForm.estimated_minutes) || 30,
      is_active: areaForm.is_active
    };

    try {
      if (editingArea) {
        await adminService.updateDeliveryArea(editingArea.id, payload);
      } else {
        await adminService.createDeliveryArea(payload);
      }
      setShowAreaModal(false);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
          Delivery Logistics Management
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Configure default delivery charges, free thresholds, and manage serviceable areas in Noakhali.
        </p>
      </div>

      {/* Global Delivery Settings Box */}
      <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Settings className="w-4 h-4 text-amber-400" /> Global Delivery Charges & Free Threshold
          </h2>
          {settingsSaved && (
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Settings Saved!
            </span>
          )}
        </div>

        <form onSubmit={handleSaveSettings} className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">
              Default Delivery Charge (৳)
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={settings.default_delivery_charge}
              onChange={(e) => setSettings({ ...settings, default_delivery_charge: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">
              Free Delivery Threshold (৳)
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={settings.free_delivery_threshold}
              onChange={(e) => setSettings({ ...settings, free_delivery_threshold: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">
              Estimated Delivery Time
            </label>
            <input
              type="text"
              value={settings.estimated_delivery_time}
              onChange={(e) => setSettings({ ...settings, estimated_delivery_time: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
            />
          </div>

          <div className="sm:col-span-3 flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.is_delivery_enabled}
                onChange={(e) => setSettings({ ...settings, is_delivery_enabled: e.target.checked })}
                className="rounded"
              />
              Enable Home Delivery Service
            </label>

            <button
              type="submit"
              disabled={savingSettings}
              className="px-6 py-2.5 rounded-xl bg-amber-400 text-black text-xs font-bold hover:brightness-110"
            >
              {savingSettings ? 'Updating...' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </div>

      {/* Serviceable Areas Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-400" /> Serviceable Delivery Areas
            </h2>
            <p className="text-xs text-gray-400">Add or manage coverage zones across Noakhali</p>
          </div>
          <button
            onClick={() => {
              setEditingArea(null);
              setAreaForm({ name: '', charge: '', estimated_minutes: '30', is_active: true });
              setShowAreaModal(true);
            }}
            className="px-4 py-2 rounded-xl bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Delivery Area
          </button>
        </div>

        <div className="bg-[#13151f] border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#171926] text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <th className="py-3.5 px-4">Area Name</th>
                <th className="py-3.5 px-4">Specific Fee Override</th>
                <th className="py-3.5 px-4">Est. Time</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/80">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">Loading areas...</td>
                </tr>
              ) : areas.map((a) => (
                <tr key={a.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">
                    {a.name}
                  </td>
                  <td className="py-3 px-4 text-amber-400 font-bold">
                    {a.charge !== null && a.charge !== undefined ? `৳${a.charge}` : 'Uses Default'}
                  </td>
                  <td className="py-3 px-4 text-gray-400">
                    ~{a.estimated_minutes} mins
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleToggleArea(a)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        a.is_active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {a.is_active ? 'Serviceable' : 'Disabled'}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingArea(a);
                          setAreaForm({
                            name: a.name,
                            charge: a.charge !== null ? String(a.charge) : '',
                            estimated_minutes: String(a.estimated_minutes),
                            is_active: a.is_active
                          });
                          setShowAreaModal(true);
                        }}
                        className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteArea(a.id)}
                        className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-500/20 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Area Modal */}
      {showAreaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-[#141620] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <h3 className="font-bold text-white text-base">
                {editingArea ? 'Edit Delivery Area' : 'Add Delivery Area'}
              </h3>
              <button onClick={() => setShowAreaModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAreaSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Area Name *</label>
                <input
                  type="text"
                  required
                  value={areaForm.name}
                  onChange={(e) => setAreaForm({ ...areaForm, name: e.target.value })}
                  placeholder="e.g. Maijdee Court"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Custom Fee (৳, Optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={areaForm.charge}
                    onChange={(e) => setAreaForm({ ...areaForm, charge: e.target.value })}
                    placeholder="Empty = default"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Est. Minutes</label>
                  <input
                    type="number"
                    value={areaForm.estimated_minutes}
                    onChange={(e) => setAreaForm({ ...areaForm, estimated_minutes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={areaForm.is_active}
                  onChange={(e) => setAreaForm({ ...areaForm, is_active: e.target.checked })}
                  className="rounded"
                />
                Active (Riders service this area)
              </label>

              <div className="pt-2 flex justify-end gap-2 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowAreaModal(false)}
                  className="px-4 py-2 text-xs text-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-400 text-black text-xs font-bold"
                >
                  Save Area
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDelivery;
