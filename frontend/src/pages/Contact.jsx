import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Calendar,
  Users
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '19:30',
    guests: '2',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '19:30',
        guests: '2',
        notes: '',
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
          Connect With Us
        </span>
        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl font-bold text-white">
          Contact & Table Reservation
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          We welcome you to Royal Lounge Restaurant. Book a table for family gatherings or get in touch for special catering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Info & Details */}
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Phone Card */}
            <div className="bg-[#141620] border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm">Direct Phone</h3>
              <p className="text-xs text-gray-400">Call for immediate table booking or inquiry</p>
              <a href="tel:+8801812345678" className="inline-block text-amber-400 font-semibold text-sm hover:underline">
                +880 1812-345678
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-[#141620] border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm">WhatsApp Chat</h3>
              <p className="text-xs text-gray-400">Chat with our customer service team</p>
              <a
                href="https://wa.me/8801812345678"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-emerald-400 font-semibold text-sm hover:underline"
              >
                Start WhatsApp Chat
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-[#141620] border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm">Email Address</h3>
              <p className="text-xs text-gray-400">Corporate & event inquiries</p>
              <a href="mailto:contact@royalloungebd.com" className="inline-block text-gray-300 font-semibold text-sm hover:underline">
                contact@royalloungebd.com
              </a>
            </div>

            {/* Hours Card */}
            <div className="bg-[#141620] border border-gray-800 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-white font-bold text-sm">Daily Operating Hours</h3>
              <p className="text-xs text-gray-400">Saturday – Friday</p>
              <p className="text-amber-400 font-semibold text-sm">11:00 AM – 11:30 PM</p>
            </div>

          </div>

          {/* Address Box */}
          <div className="bg-[#141620] border border-gray-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" /> Restaurant Location
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Hospital Road, Maijdee Court, Noakhali - 3800, Bangladesh.
            </p>
            <p className="text-xs text-gray-400">
              Centrally situated in Maijdee Court with convenient parking, air-conditioned family cabins, and high-speed Wi-Fi.
            </p>
          </div>

        </div>

        {/* Reservation / Contact Form */}
        <div className="bg-[#141620] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <h2 className="text-xl font-bold text-white">Reserve a Table</h2>
            <p className="text-xs text-gray-400 mt-1">
              Planning a family feast, birthday, or executive dinner? Let us know in advance!
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Reservation Request Sent!</h3>
              <p className="text-gray-300 text-sm">
                Thank you, {formData.name || 'valued guest'}. Our hospitality manager will call you shortly on your phone to confirm your table!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Your Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Asif Mahmud"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:border-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Phone Number <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 01812345678"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:border-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Reservation Date <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:border-amber-400 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Number of Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white focus:border-amber-400 focus:outline-hidden"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="4">3 - 4 Persons</option>
                    <option value="6">5 - 6 Persons</option>
                    <option value="10">Family Feast (7 - 10 Persons)</option>
                    <option value="15+">Large Group (12+ Persons)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Special Notes or Dietary Preferences
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Birthday celebration, prefer quiet VIP corner, kids highchair needed"
                  className="w-full px-4 py-2 rounded-xl bg-[#1b1d28] border border-gray-700 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-amber-400 to-yellow-400 hover:brightness-110 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Table Reservation</span>
              </button>
            </form>
          )}

        </div>

      </div>

      {/* Embedded Google Maps */}
      <div className="rounded-3xl overflow-hidden border border-gray-800 h-96 shadow-2xl">
        <iframe
          title="Royal Lounge Noakhali Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117366.19176378401!2d91.0305886!3d22.8711142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3754a5a54db5204b%3A0xe543b3d1796dcf9f!2sMaijdee%20Court%2C%20Noakhali!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd"
          className="w-full h-full border-0 filter grayscale-[30%] contrast-125"
          loading="lazy"
        />
      </div>

    </div>
  );
};

export default Contact;
