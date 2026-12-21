import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-[#6D7D5A] text-xs font-bold uppercase tracking-widest">
          Connect With Us
        </span>
        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl font-bold text-[#000000]">
          Contact & Table Reservation
        </h1>
        <p className="text-[#666666] text-sm max-w-xl mx-auto">
          We welcome you to Royal Lounge Restaurant. Book a table for family gatherings or get in touch for special catering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Info & Details */}
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Phone Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#6D7D5A]/10 text-[#6D7D5A] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-[#000000] font-bold text-sm">Direct Phone</h3>
              <p className="text-xs text-[#666666]">Call for immediate table booking or inquiry</p>
              <div className="flex flex-col space-y-1">
                <a href="tel:+8801711654678" className="inline-block text-[#6D7D5A] font-semibold text-sm hover:underline">
                  +880 1711-654678
                </a>
                <a href="tel:+8801829977113" className="inline-block text-[#6D7D5A] font-semibold text-sm hover:underline">
                  +880 1829-977113
                </a>
                <a href="tel:09655665566" className="inline-block text-[#6D7D5A] font-semibold text-sm hover:underline">
                  09655-665566
                </a>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#6D7D5A]/15 text-[#4A563C] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-[#000000] font-bold text-sm">WhatsApp Chat</h3>
              <p className="text-xs text-[#666666]">Chat with our customer service team</p>
              <a
                href="https://wa.me/8801711654678"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-[#4A563C] font-semibold text-sm hover:underline"
              >
                +880 1711-654678
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#6D7D5A]/10 text-[#4A563C] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-[#000000] font-bold text-sm">Email Address</h3>
              <p className="text-xs text-[#666666]">Corporate & event inquiries</p>
              <a href="mailto:royalloungethe@gmail.com" className="inline-block text-[#202020] font-semibold text-sm hover:underline">
                royalloungethe@gmail.com
              </a>
            </div>

            {/* Hours Card */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#AD6D4C]/10 text-[#AD6D4C] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-[#000000] font-bold text-sm">Daily Operating Hours</h3>
              <p className="text-xs text-[#666666]">Saturday – Friday</p>
              <p className="text-[#6D7D5A] font-semibold text-sm">11:00 AM – 11:30 PM</p>
            </div>

          </div>

          {/* Address Box */}
          <div className="bg-white border border-black/10 rounded-2xl p-6 space-y-3">
            <h3 className="text-[#000000] font-bold text-base flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#6D7D5A]" /> The Royal Lounge · দ্যা রয়েল লাউঞ্জ
            </h3>
            <p className="text-[#202020] text-sm leading-relaxed">
              Public Library Bhavan (4th Floor &amp; Rooftop), Town Hall More, Maizdee Court, Noakhali.
            </p>
            <p className="text-[#202020] text-sm leading-relaxed">
              পাবলিক লাইব্রেরী ভবন (৫ম তলা ও রুপটপ), টাউন হল মোড়, মাইজদী কোট, নোয়াখালী।
            </p>
            <p className="text-xs text-[#666666]">
              Centrally situated at Town Hall More in Maizdee Court with rooftop dining, air-conditioned family cabins, and high-speed Wi-Fi.
            </p>
            <div className="pt-2 border-t border-black/10 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <span className="text-[#666666] uppercase tracking-wider">Follow Us:</span>
              <a
                href="https://www.instagram.com/theroyallounge.maizdee"
                target="_blank"
                rel="noreferrer"
                className="text-[#202020] hover:text-[#6D7D5A] hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@theroyallounge.maizdee"
                target="_blank"
                rel="noreferrer"
                className="text-[#202020] hover:text-[#6D7D5A] hover:underline"
              >
                TikTok
              </a>
              <a
                href="https://www.linkedin.com/in/theroyalloungemaizdee"
                target="_blank"
                rel="noreferrer"
                className="text-[#202020] hover:text-[#6D7D5A] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="bg-white border border-black/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <h2 className="text-xl font-bold text-[#000000]">Send Us a Message</h2>
            <p className="text-xs text-[#666666] mt-1">
              Have a question, feedback, or inquiry? Drop us a note and we’ll reply shortly.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#6D7D5A]/15 border border-[#6D7D5A]/40 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#4A563C] mx-auto" />
              <h3 className="text-lg font-bold text-[#000000]">Message Sent!</h3>
              <p className="text-[#202020] text-sm">
                Thank you, {formData.name || 'valued guest'}. We’ll get back to you at {formData.email || 'your email'} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                  Name <span className="text-[#6D7D5A]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                  Email <span className="text-[#6D7D5A]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                  Subject <span className="text-[#6D7D5A]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202020] mb-1.5">
                  Message <span className="text-[#666666] font-normal">(optional)</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:border-[#202020] focus:outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-bold text-white bg-[#202020] hover:bg-black shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}

        </div>

      </div>

      {/* Embedded Google Maps */}
      <div className="rounded-3xl overflow-hidden border border-black/10 h-96 shadow-2xl">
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
