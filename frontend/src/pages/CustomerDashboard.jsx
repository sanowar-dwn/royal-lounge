import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { orderService, deliveryService } from '../services/orderService';
import { mockStore } from '../mock/mockStore';
import {
  User,
  ShoppingBag,
  MapPin,
  Lock,
  Compass,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

const CustomerDashboard = () => {
  const { user, refreshUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'addresses', 'profile', 'security'

  // Data
  const [orders, setOrders] = useState(() => mockStore.getMyOrders());
  const [addresses, setAddresses] = useState(() => mockStore.getAddresses());
  const [areas, setAreas] = useState(() => mockStore.getDeliveryAreas());
  const [loadingOrders, setLoadingOrders] = useState(false);

  // New Address Form
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    title: 'Home',
    recipient_name: user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : 'Tanjil Ahmed',
    phone: user?.phone || '+8801712987654',
    area: 'Housing Estate',
    address_line: '',
    delivery_instructions: '',
    is_default: false
  });

  // Profile Edit
  const [profileForm, setProfileForm] = useState({
    first_name: user?.first_name || 'Tanjil',
    last_name: user?.last_name || 'Ahmed',
    phone: user?.phone || '+8801712987654'
  });
  const [profileSuccess, setProfileSuccess] = useState('');

  // Password Change
  const [passForm, setPassForm] = useState({
    old_password: '',
    new_password: '',
  });
  const [passMsg, setPassMsg] = useState({ text: '', isError: false });

  useEffect(() => {
    // Load customer orders
    orderService.getMyOrders()
      .then(data => {
        if (data && data.length > 0) setOrders(data);
        setLoadingOrders(false);
      })
      .catch(() => {
        setLoadingOrders(false);
      });

    // Load addresses
    authService.getAddresses()
      .then(data => {
        if (data && data.length > 0) setAddresses(data);
      })
      .catch(() => {});

    // Load delivery areas
    deliveryService.getDeliveryAreas()
      .then(data => {
        if (data && data.length > 0) {
          setAreas(data);
          setNewAddr(prev => ({ ...prev, area: data[0].name }));
        }
      })
      .catch(() => {});
  }, []);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const added = await authService.addAddress(newAddr);
      setAddresses([added, ...addresses]);
      setShowAddAddress(false);
      setNewAddr({
        title: 'Home',
        recipient_name: '',
        phone: '',
        area: areas[0]?.name || '',
        address_line: '',
        delivery_instructions: '',
        is_default: false
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await authService.deleteAddress(id);
      setAddresses(addresses.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await authService.updateProfile(profileForm);
      await refreshUser();
      setProfileSuccess('Profile updated successfully!');
      setTimeout(() => setProfileSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await authService.changePassword(passForm);
      setPassMsg({ text: 'Password updated successfully!', isError: false });
      setPassForm({ old_password: '', new_password: '' });
      setTimeout(() => setPassMsg({ text: '', isError: false }), 3000);
    } catch (err) {
      console.error(err);
      const detail = err.response?.data?.old_password?.[0] || 'Failed to change password.';
      setPassMsg({ text: detail, isError: true });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Profile Banner */}
      <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#202020] text-white flex items-center justify-center font-bold text-2xl uppercase shadow-lg shadow-black/10">
            {user?.first_name ? user.first_name[0] : (user?.username ? user.username[0] : 'U')}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#000000]">
              {user?.first_name ? `${user.first_name} ${user.last_name || ''}` : user?.username}
            </h1>
            <p className="text-[#666666] text-xs sm:text-sm">{user?.email} • {user?.phone || 'No phone set'}</p>
            <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#6D7D5A]/10 text-[#6D7D5A]">
              {user?.role} Account
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {(user?.role === 'admin' || user?.role === 'staff') && (
            <Link
              to="/admin"
              className="px-4 py-2 rounded-xl bg-[#6D7D5A]/10 hover:bg-black text-[#6D7D5A] hover:text-black border border-[#6D7D5A]/40 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Portal
            </Link>
          )}
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="px-4 py-2 rounded-xl bg-[#EDE4DC] hover:bg-red-50 text-[#202020] hover:text-red-700 border border-black/15 text-xs font-semibold transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-black/10 pb-2 overflow-x-auto">
        {[
          { id: 'orders', label: 'My Orders', icon: ShoppingBag, count: orders.length },
          { id: 'addresses', label: 'Saved Addresses', icon: MapPin, count: addresses.length },
          { id: 'profile', label: 'Profile Information', icon: User },
          { id: 'security', label: 'Security & Password', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#202020] text-white shadow-md shadow-black/10'
                  : 'bg-white text-[#666666] hover:text-black border border-black/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab.id ? 'bg-black/20 text-black font-bold' : 'bg-[#EDE4DC] text-[#202020]'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}

      {/* 1. ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {loadingOrders ? (
            <div className="py-16 text-center text-[#666666]">Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div className="bg-white border border-black/10 rounded-3xl p-12 text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-xl font-bold text-[#000000]">No Orders Yet</h3>
              <p className="text-[#666666] text-sm">
                You haven't ordered from Royal Lounge yet. Check out our menu and place your first royal meal!
              </p>
              <Link
                to="/menu"
                className="inline-block px-6 py-2.5 rounded-xl bg-[#202020] text-white font-bold text-sm"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="bg-white border border-black/10 rounded-2xl p-5 sm:p-6 space-y-4 hover:border-black/15 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-black/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base font-bold text-[#6D7D5A]">
                        #{o.order_number}
                      </span>
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        o.order_status === 'delivered'
                          ? 'bg-emerald-500/20 text-[#4A563C]'
                          : o.order_status === 'cancelled'
                          ? 'bg-red-500/20 text-red-700'
                          : 'bg-[#6D7D5A]/15 text-[#6D7D5A]'
                      }`}>
                        {o.order_status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-[#666666]">
                      <span>{new Date(o.created_at).toLocaleString()}</span>
                      <span className="text-[#000000] font-bold text-sm">৳{o.total_amount}</span>
                    </div>
                  </div>

                  {/* Items summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#202020]">
                    <div>
                      <p className="text-xs text-[#666666] uppercase font-semibold mb-1">Dishes</p>
                      <ul className="space-y-1">
                        {o.items?.map((item) => (
                          <li key={item.id} className="text-xs">
                            <span className="text-[#6D7D5A] font-bold">{item.quantity}x</span> {item.food_name} (৳{item.total_price})
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs text-[#666666] uppercase font-semibold mb-1">Logistics</p>
                      <p className="text-xs text-[#202020]">Area: {o.delivery_area}</p>
                      <p className="text-xs text-[#666666]">{o.delivery_address}</p>
                      <p className="text-xs text-[#666666] mt-1">Payment: <strong className="text-[#000000] uppercase">{o.payment_method}</strong> ({o.payment_status})</p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <Link
                      to={`/order-track?order_number=${o.order_number}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4ECE5] hover:bg-black hover:text-black text-[#6D7D5A] text-xs font-semibold border border-black/15 transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5" /> Track Live Status
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. SAVED ADDRESSES TAB */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-[#000000]">Your Saved Addresses</h3>
            <button
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="px-4 py-2 rounded-xl bg-[#202020] text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add New Address
            </button>
          </div>

          {/* Add Address Form */}
          {showAddAddress && (
            <div className="bg-white border border-[#6D7D5A]/40 rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-bold text-[#000000] uppercase tracking-wider">
                New Delivery Address
              </h4>
              <form onSubmit={handleAddAddress} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#666666] mb-1">Title (e.g. Home, Office)</label>
                  <input
                    type="text"
                    required
                    value={newAddr.title}
                    onChange={(e) => setNewAddr({ ...newAddr, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#666666] mb-1">Recipient Name</label>
                  <input
                    type="text"
                    required
                    value={newAddr.recipient_name}
                    onChange={(e) => setNewAddr({ ...newAddr, recipient_name: e.target.value })}
                    placeholder="e.g. Tanjil Ahmed"
                    className="w-full px-3 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#666666] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    placeholder="018XXXXXXXX"
                    className="w-full px-3 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#666666] mb-1">Delivery Area in Noakhali</label>
                  <select
                    value={newAddr.area}
                    onChange={(e) => setNewAddr({ ...newAddr, area: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                  >
                    {areas.map((a) => (
                      <option key={a.id} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#666666] mb-1">Street Address</label>
                  <textarea
                    required
                    rows={2}
                    value={newAddr.address_line}
                    onChange={(e) => setNewAddr({ ...newAddr, address_line: e.target.value })}
                    placeholder="House/Holding #, Road, Area landmark"
                    className="w-full px-3 py-2 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 text-xs text-[#202020] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newAddr.is_default}
                      onChange={(e) => setNewAddr({ ...newAddr, is_default: e.target.checked })}
                      className="rounded"
                    />
                    Set as default delivery address
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(false)}
                      className="px-4 py-2 text-xs text-[#666666] hover:text-black"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#202020] text-white text-xs font-bold"
                    >
                      Save Address
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* List Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white border border-black/10 rounded-2xl p-5 space-y-2 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#000000] text-sm flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#6D7D5A]" /> {addr.title}
                  </span>
                  {addr.is_default && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A563C] bg-[#6D7D5A]/15 px-2 py-0.5 rounded">
                      Default
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#202020] font-semibold">{addr.recipient_name} • {addr.phone}</p>
                <p className="text-xs text-[#666666]">{addr.address_line}</p>
                <p className="text-[11px] text-[#6D7D5A]/80 font-medium">Area: {addr.area}</p>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-1.5 text-[#666666] hover:text-red-700 transition-colors"
                    title="Delete address"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 max-w-xl space-y-4">
          <h3 className="text-lg font-bold text-[#000000]">Update Personal Profile</h3>

          {profileSuccess && (
            <div className="p-3 rounded-xl bg-[#6D7D5A]/15 border border-emerald-500/40 text-[#4A563C] text-xs">
              {profileSuccess}
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#666666] mb-1">First Name</label>
                <input
                  type="text"
                  value={profileForm.first_name}
                  onChange={(e) => setProfileForm({ ...profileForm, first_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#666666] mb-1">Last Name</label>
                <input
                  type="text"
                  value={profileForm.last_name}
                  onChange={(e) => setProfileForm({ ...profileForm, last_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#666666] mb-1">Phone Number</label>
              <input
                type="tel"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#666666] mb-1">Email (Read Only)</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#EDE4DC] border border-black/10 text-sm text-[#666666] cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#202020] text-white text-xs font-bold hover:brightness-110"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}

      {/* 4. SECURITY TAB */}
      {activeTab === 'security' && (
        <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 max-w-xl space-y-4">
          <h3 className="text-lg font-bold text-[#000000]">Change Account Password</h3>

          {passMsg.text && (
            <div className={`p-3 rounded-xl text-xs border ${
              passMsg.isError ? 'bg-red-50 border-red-500/40 text-red-300' : 'bg-[#6D7D5A]/15 border-emerald-500/40 text-[#4A563C]'
            }`}>
              {passMsg.text}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#666666] mb-1">Current Password</label>
              <input
                type="password"
                required
                value={passForm.old_password}
                onChange={(e) => setPassForm({ ...passForm, old_password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#666666] mb-1">New Password</label>
              <input
                type="password"
                required
                value={passForm.new_password}
                onChange={(e) => setPassForm({ ...passForm, new_password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#202020] text-white text-xs font-bold hover:brightness-110"
            >
              Update Password
            </button>
          </form>
        </div>
      )}

    </div>
  );
};

export default CustomerDashboard;
