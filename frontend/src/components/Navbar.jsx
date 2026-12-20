import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  UtensilsCrossed,
  ShoppingBag,
  User as UserIcon,
  Menu as MenuIcon,
  X,
  Compass,
  ShieldCheck,
  LogOut,
  ChevronDown
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { totalItemsCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Menu', path: '/menu' },
    { name: 'Catering', path: '/catering' },
    { name: 'Events', path: '/collaborations-events' },
    { name: 'Awards & Media', path: '/awards-media' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4ECE5]/95 backdrop-blur-md border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#202020] flex items-center justify-center shadow-sm group-hover:bg-black transition-colors">
              <UtensilsCrossed className="w-5 h-5 text-[#F4ECE5]" />
            </div>
            <div>
              <span className="font-['Cinzel'] tracking-widest text-xl font-bold text-[#000000] block leading-tight">
                ROYAL LOUNGE
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#666666] font-medium">
                Noakhali • Fine Dining
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium transition-all border-b-2 ${
                  isActive(link.path)
                    ? 'text-[#000000] border-[#000000]'
                    : 'text-[#202020] border-transparent hover:text-[#000000] hover:border-black/30'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Icons (Cart, Auth, Mobile toggle) */}
          <div className="flex items-center gap-3">
            
            {/* Mock / Demo Mode indicator */}
            <div
              className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D7D5A]/15 border border-[#6D7D5A]/30 text-[#4A563C] text-[11px] font-medium"
              title="Seamless fallback mock data active when backend is offline"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#6D7D5A] animate-pulse" />
              <span>Mock Data Active</span>
            </div>

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl bg-white hover:bg-[#EDE4DC] border border-black/10 text-[#202020] hover:text-black transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#202020] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItemsCount}
                </span>
              )}
            </Link>

            {/* User Dropdown / Sign In */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white hover:bg-[#EDE4DC] border border-black/10 text-sm font-medium text-[#202020] transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-[#6D7D5A]/20 text-[#202020] flex items-center justify-center font-bold text-xs uppercase">
                    {user.first_name ? user.first_name[0] : (user.username ? user.username[0] : 'U')}
                  </div>
                  <span className="hidden sm:inline-block max-w-[100px] truncate text-[#202020]">
                    {user.first_name || user.username}
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#666666]" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-black/10 shadow-xl py-2 z-50 divide-y divide-black/10 animate-fadeIn">
                    <div className="px-4 py-3">
                      <p className="text-xs text-[#666666]">Signed in as</p>
                      <p className="text-sm font-semibold text-[#000000] truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase font-bold rounded bg-[#6D7D5A]/15 text-[#4A563C]">
                        {user.role}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-[#202020] hover:bg-[#F4ECE5]"
                      >
                        <UserIcon className="w-4 h-4 text-[#6D7D5A]" />
                        My Dashboard
                      </Link>
                      <Link
                        to="/order-track"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-[#202020] hover:bg-[#F4ECE5]"
                      >
                        <Compass className="w-4 h-4 text-[#6D7D5A]" />
                        Track Orders
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-[#AD6D4C] font-medium hover:bg-[#AD6D4C]/10"
                        >
                          <ShieldCheck className="w-4 h-4 text-[#AD6D4C]" />
                          Admin Portal
                        </Link>
                      )}
                    </div>

                    <div className="py-1">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#202020] hover:text-black hover:bg-black/5 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/menu"
                  className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-none text-sm font-semibold text-white bg-[#202020] hover:bg-black transition-colors uppercase tracking-wider"
                >
                  Order Now
                </Link>
              </div>
            )}

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white text-[#000000] hover:bg-[#EDE4DC] border border-black/10"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-black/10 px-4 pt-2 pb-6 space-y-2 animate-slideDown">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-medium ${
                isActive(link.path)
                  ? 'text-[#000000] bg-[#F4ECE5]'
                  : 'text-[#202020] hover:text-black hover:bg-[#F4ECE5]/60'
              }`}
            >
              {link.name}
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-base font-semibold text-[#AD6D4C] bg-[#AD6D4C]/10"
            >
              Admin Portal
            </Link>
          )}
          {!user && (
            <div className="pt-2 grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-none border border-black/20 text-[#202020] font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-none bg-[#202020] text-white font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
