import React from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-[#202020] border-t border-white/10 text-[#E1E1E1] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F4ECE5] flex items-center justify-center text-[#202020]">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="font-['Cinzel'] tracking-widest text-lg font-bold text-white">
                ROYAL LOUNGE
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#E1E1E1]">
              Noakhali’s premier culinary sanctuary where regal hospitality meets rich heritage flavors. Authentic Dum Kacchi, sizzling steaks, artisan burgers, and handcrafted mocktails.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#F4ECE5] hover:text-[#202020] flex items-center justify-center transition-all"
                title="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/theroyallounge.maizdee"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#F4ECE5] hover:text-[#202020] flex items-center justify-center transition-all"
                title="Instagram (@theroyallounge.maizdee)"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.tiktok.com/@theroyallounge.maizdee"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#F4ECE5] hover:text-[#202020] flex items-center justify-center transition-all"
                title="TikTok (@theroyallounge.maizdee)"
              >
                <TikTokIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/theroyalloungemaizdee"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#F4ECE5] hover:text-[#202020] flex items-center justify-center transition-all"
                title="LinkedIn (theroyalloungemaizdee)"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://wa.me/8801711654678"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#2A2A2A] text-white hover:bg-[#F4ECE5] hover:text-[#202020] flex items-center justify-center transition-all"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E1E1E1]">
              <li>
                <Link to="/menu" className="hover:text-white transition-colors">Our Full Menu</Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-white transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/catering" className="hover:text-white transition-colors">Catering & Events</Link>
              </li>
              <li>
                <Link to="/collaborations-events" className="hover:text-white transition-colors">Collaborations & Events</Link>
              </li>
              <li>
                <Link to="/awards-media" className="hover:text-white transition-colors">Awards & Media</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">Story & Atmosphere</Link>
              </li>
              <li>
                <Link to="/order-track" className="hover:text-white transition-colors">Live Order Tracker</Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Reservations & Location</Link>
              </li>
              <li>
                <Link to="/admin" className="text-[#AAAAAA] hover:text-white transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#AD6D4C]" /> Opening Hours
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-white font-medium">Saturday – Friday</p>
                <p className="text-[#E1E1E1] font-semibold">11:00 AM – 11:30 PM</p>
                <p className="text-xs text-[#AAAAAA] mt-1">Dine-in, Takeaway & Delivery</p>
              </div>
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs text-[#E1E1E1]">
                  <span className="text-[#AD6D4C] font-bold">Fast Delivery:</span> Maijdee, Sonapur, Hospital Road, Housing Estate & Chaumuhani.
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact & Location
            </h4>
            <div className="space-y-3 text-sm text-[#E1E1E1]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#AD6D4C] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="text-white font-medium">The Royal Lounge · দ্যা রয়েল লাউঞ্জ</p>
                  <p>Public Library Bhavan (4th Floor &amp; Rooftop), Town Hall More, Maizdee Court, Noakhali.</p>
                  <p className="text-xs text-[#AAAAAA]">পাবলিক লাইব্রেরী ভবন (৫ম তলা ও রুপটপ), টাউন হল মোড়, মাইজদী কোট, নোয়াখালী।</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#AD6D4C] shrink-0 mt-1" />
                <div className="flex flex-col space-y-1">
                  <a href="tel:+8801711654678" className="hover:text-white">+880 1711-654678</a>
                  <a href="tel:+8801829977113" className="hover:text-white">+880 1829-977113</a>
                  <a href="tel:09655665566" className="hover:text-white">09655-665566</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#AD6D4C] shrink-0" />
                <a href="mailto:royalloungethe@gmail.com" className="hover:text-white">royalloungethe@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#AAAAAA] gap-4">
          <p className="text-white">© {new Date().getFullYear()} Royal Lounge Restaurant. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Payment by Cash on Delivery & SSLCOMMERZ</span>
            <span>•</span>
            <span>Crafted for Noakhali</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
