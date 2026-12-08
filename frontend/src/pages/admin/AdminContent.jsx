import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { mockStore } from '../../mock/mockStore';
import { getDishPlaceholder } from '../../utils/placeholderImages';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Check,
  X,
  FileText,
  Clock,
  Phone,
  Mail,
  MapPin,
  Upload
} from 'lucide-react';

const AdminContent = () => {
  const [gallery, setGallery] = useState(() => mockStore.getGallery());
  const [info, setInfo] = useState(() => mockStore.getRestaurantInfo());
  const [loading, setLoading] = useState(false);
  const [infoSaved, setInfoSaved] = useState(false);

  // Gallery Modal
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    tag: 'Ambiance',
    display_order: '0'
  });
  const [galleryFile, setGalleryFile] = useState(null);
  const [savingGallery, setSavingGallery] = useState(false);

  const loadData = () => {
    Promise.all([
      adminService.getGallery(),
      adminService.getRestaurantInfo()
    ])
      .then(([gData, iData]) => {
        if (gData && gData.length > 0) setGallery(gData);
        else setGallery(mockStore.getGallery());
        if (iData && Object.keys(iData).length > 0) setInfo(iData);
        else setInfo(mockStore.getRestaurantInfo());
        setLoading(false);
      })
      .catch(() => {
        setGallery(mockStore.getGallery());
        setInfo(mockStore.getRestaurantInfo());
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInfoSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminService.updateRestaurantInfo(info);
      setInfoSaved(true);
      setTimeout(() => setInfoSaved(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGallery = async (id) => {
    if (window.confirm('Delete this gallery photo?')) {
      try {
        await adminService.deleteGalleryImage(id);
        setGallery(gallery.filter(g => g.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCreateGallery = async (e) => {
    e.preventDefault();
    setSavingGallery(true);
    const data = new FormData();
    data.append('title', galleryForm.title);
    data.append('tag', galleryForm.tag);
    data.append('display_order', galleryForm.display_order);
    if (galleryFile) {
      data.append('image', galleryFile);
    }
    try {
      await adminService.createGalleryImage(data);
      setShowGalleryModal(false);
      setGalleryFile(null);
      setGalleryForm({ title: '', tag: 'Ambiance', display_order: '0' });
      setSavingGallery(false);
      loadData();
    } catch (err) {
      console.error(err);
      setSavingGallery(false);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Cinzel']">
          Restaurant Info & Photo Gallery
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          Edit brand story, operating hours, contact phone, and manage restaurant ambiance photos.
        </p>
      </div>

      {/* 1. Restaurant Brand Story & Information */}
      {info && (
        <div className="bg-[#13151f] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-400" /> Restaurant Story & Contact Details
            </h2>
            {infoSaved && (
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Changes Published!
              </span>
            )}
          </div>

          <form onSubmit={handleInfoSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Restaurant Name</label>
                <input
                  type="text"
                  value={info.name || ''}
                  onChange={(e) => setInfo({ ...info, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Tagline</label>
                <input
                  type="text"
                  value={info.tagline || ''}
                  onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={info.phone || ''}
                  onChange={(e) => setInfo({ ...info, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1">Email</label>
                <input
                  type="email"
                  value={info.email || ''}
                  onChange={(e) => setInfo({ ...info, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 mb-1">Operating Hours</label>
                <input
                  type="text"
                  value={info.opening_hours || ''}
                  onChange={(e) => setInfo({ ...info, opening_hours: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 mb-1">Address</label>
                <input
                  type="text"
                  value={info.address || ''}
                  onChange={(e) => setInfo({ ...info, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 mb-1">About Story (About Page & Hero)</label>
                <textarea
                  rows={4}
                  value={info.about_story || ''}
                  onChange={(e) => setInfo({ ...info, about_story: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-400 text-black text-xs font-bold hover:brightness-110"
              >
                Save Restaurant Info
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. Photo Gallery Management */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400" /> Restaurant Photo Gallery
            </h2>
            <p className="text-xs text-gray-400">Photos displayed in the Ambiance & Dishes gallery</p>
          </div>
          <button
            onClick={() => setShowGalleryModal(true)}
            className="px-4 py-2 rounded-xl bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Photo
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((g) => (
            <div
              key={g.id}
              className="bg-[#13151f] border border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between group relative"
            >
              <div className="h-40 bg-gray-900 relative">
                <img
                  src={g.image_url || g.image || getDishPlaceholder(g.title, g.tag)}
                  alt={g.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-[10px] font-bold text-amber-400 px-2 py-0.5 rounded">
                  {g.tag}
                </span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <p className="text-xs font-semibold text-white line-clamp-1">{g.title || 'Gallery item'}</p>
                <button
                  onClick={() => handleDeleteGallery(g.id)}
                  className="p-1 text-gray-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-[#141620] border border-gray-800 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <h3 className="font-bold text-white text-base">Add Photo to Gallery</h3>
              <button onClick={() => setShowGalleryModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGallery} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Title / Caption *</label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="e.g. VIP Alcove Family Cabin"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Category Tag</label>
                <select
                  value={galleryForm.tag}
                  onChange={(e) => setGalleryForm({ ...galleryForm, tag: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:outline-hidden"
                >
                  <option value="Ambiance">Ambiance</option>
                  <option value="Dishes">Dishes</option>
                  <option value="Drinks">Drinks</option>
                  <option value="Dining">Dining</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Photo Upload (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setGalleryFile(e.target.files[0])}
                  className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-400 file:text-black cursor-pointer"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowGalleryModal(false)}
                  className="px-4 py-2 text-xs text-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingGallery}
                  className="px-5 py-2 rounded-xl bg-amber-400 text-black text-xs font-bold"
                >
                  {savingGallery ? 'Saving...' : 'Add to Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminContent;
