import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Tags,
  Percent,
  Truck,
  Users,
  Image as ImageIcon,
  BarChart3,
  LogOut,
  ChevronRight,
  ExternalLink,
  Menu as MenuIcon,
  X,
  ShieldCheck
} from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Food Items', path: '/admin/foods', icon: UtensilsCrossed },
    { name: 'Categories', path: '/admin/categories', icon: Tags },
    { name: 'Coupons', path: '/admin/coupons', icon: Percent },
    { name: 'Delivery Areas', path: '/admin/delivery', icon: Truck },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Info & Gallery', path: '/admin/content', icon: ImageIcon },
    { name: 'Sales Reports', path: '/admin/reports', icon: BarChart3 },
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-gray-100 flex flex-col md:flex-row">
      
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#12131b] border-b border-gray-800">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center text-black font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-['Cinzel'] font-bold text-white tracking-wider text-sm">
            ROYAL ADMIN
          </span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl bg-gray-800 text-gray-300"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0e1017] border-r border-gray-800/80 flex flex-col justify-between transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-gray-800/80 flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black font-black">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <span className="font-['Cinzel'] tracking-wider text-base font-bold bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent block">
                  ROYAL LOUNGE
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                  Staff Control Center
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-400 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Mock Data Active
                </span>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-amber-400 text-black shadow-md shadow-amber-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {active && <ChevronRight className="w-3.5 h-3.5" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-gray-800/80 space-y-3">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-medium text-gray-400 hover:text-white bg-[#161822] border border-gray-800 hover:border-gray-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>View Public Site</span>
          </Link>

          <div className="flex items-center justify-between px-2 pt-2">
            <div className="truncate pr-2">
              <p className="text-xs font-semibold text-white truncate">{user?.first_name || user?.username}</p>
              <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;
