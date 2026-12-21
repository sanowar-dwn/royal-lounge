import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contentService } from '../services/orderService';
import { mockStore } from '../mock/mockStore';
import {
  UtensilsCrossed,
  ShieldCheck,
  Heart,
  Award,
  Sparkles,
  ArrowRight,
  Clock,
  MapPin,
  Check,
  Target,
  Eye
} from 'lucide-react';

const About = () => {
  const [info, setInfo] = useState(() => mockStore.getRestaurantInfo());

  useEffect(() => {
    contentService.getRestaurantInfo()
      .then(data => {
        if (data && Object.keys(data).length > 0) setInfo(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-10 pb-20">
      
      {/* Hero Banner */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1600&auto=format&fit=crop"
            alt="Royal Lounge Restaurant Heritage"
            className="w-full h-full object-cover filter brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-[#6D7D5A]/45 to-black/30" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-[#F4ECE5] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#F4ECE5]" />
            <span>The Story of Royal Hospitality</span>
          </div>
          <h1 className="font-['Cinzel'] text-4xl sm:text-6xl font-bold text-white tracking-tight">
            Crafting Culinary Memories in Noakhali
          </h1>
          <p className="text-[#E1E1E1] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Where Mughlai tradition, modern gourmet mastery, and warm hospitality come together under one regal roof.
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-[#6D7D5A] text-xs font-bold uppercase tracking-widest">
              Our Heritage & Philosophy
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] leading-snug">
              Every Dish Tells a Story of Flavor and Precision
            </h2>
            <p className="text-[#202020] text-sm sm:text-base leading-relaxed">
              {info?.about_story ||
                'Founded with a passion for world-class gastronomy and warm hospitality, Royal Lounge is Noakhali’s premier destination for fine dining and celebration. From slow-cooked aromatic Dum Kacchi Biryani to smoking sizzlers, crispy gourmet burgers, and authentic tandoori kebabs, each dish is handcrafted by master chefs using premium cuts, pure ghee, and fresh local produce.'}
            </p>
            <p className="text-[#666666] text-sm leading-relaxed">
              We believe food should not just nourish, but elevate your senses. Whether you are dining in our elegant VIP cabins with family, hosting an executive lunch, or ordering hot delivery directly to your home, we treat every single order with royal attention.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10">
              <div className="space-y-1">
                <span className="text-[#6D7D5A] font-bold text-xl">100% Halal</span>
                <p className="text-xs text-[#666666]">Certified suppliers & strict hygienic kitchen</p>
              </div>
              <div className="space-y-1">
                <span className="text-[#6D7D5A] font-bold text-xl">Pure Ghee</span>
                <p className="text-xs text-[#666666]">Aged dairy ghee and authentic spices</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-black/10 shadow-2xl h-[420px] bg-[#EDE4DC]">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
              alt="Steak sizzler cooking"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
              <div className="bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-black/10 max-w-sm">
                <p className="text-[#6D7D5A] font-bold text-sm">Fine Dining & Atmosphere</p>
                <p className="text-[#202020] text-xs mt-1">Air-conditioned family halls, ambient lighting, and bespoke VIP lounges in Maijdee Court.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[#AD6D4C] text-xs font-bold uppercase tracking-[0.25em]">
            Food · Prestige · Memories
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
            Our Mission &amp; Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-10 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#6D7D5A]/15 text-[#4A563C] flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
                  Our Mission
                </span>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#000000]">
                  Making Every Dining Experience Meaningful.
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#202020] leading-relaxed">
              <p>
                Our mission is to bring people together through quality food, genuine hospitality and a welcoming environment where everyone feels valued.
              </p>
              <p className="text-[#666666]">
                We are committed to offering a diverse culinary experience, maintaining food quality and hygiene, delivering attentive service, and making memorable dining accessible to our community.
              </p>
              <p className="text-[#666666]">
                Through passion, consistency and care, we aim to make every guest feel respected, comfortable and happy to return.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-[#EDE4DC] border border-black/10 rounded-3xl p-8 sm:p-10 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#AD6D4C]/15 text-[#AD6D4C] flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
                  Our Vision
                </span>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#000000]">
                  Becoming a Place Our Community Is Proud Of.
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#202020] leading-relaxed">
              <p>
                Our vision is to become one of Noakhali’s most loved dining destinations—a place where families celebrate, friends connect, and people create memories together.
              </p>
              <p className="text-[#666666]">
                We aspire to raise the standard of local dining through quality, innovation and sincere hospitality while contributing positively to our community and creating opportunities for local talent.
              </p>
              <p className="text-[#666666]">
                We want The Royal Lounge to be more than a restaurant; we want it to become a meaningful part of the community we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Royal Quality */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#6D7D5A] text-xs font-bold uppercase tracking-widest">
            Why Dine With Us
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] mt-1">
            The Royal Standard
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 hover:border-[#6D7D5A]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#6D7D5A]/10 text-[#6D7D5A] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#000000]">Uncompromising Hygiene</h3>
            <p className="text-[#666666] text-sm leading-relaxed">
              Our state-of-the-art kitchen operates under rigorous sanitation protocols. Fresh ingredients are sanitized daily and cooked at regulated temperatures.
            </p>
          </div>

          <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 hover:border-[#6D7D5A]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#6D7D5A]/10 text-[#6D7D5A] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#000000]">Master Chef Recipes</h3>
            <p className="text-[#666666] text-sm leading-relaxed">
              Every marinade and sauce is prepared from scratch in-house. We never use artificial colors or shortcuts in our signature Dum Biryani or sizzlers.
            </p>
          </div>

          <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 hover:border-[#6D7D5A]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#6D7D5A]/10 text-[#6D7D5A] flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#000000]">Regal Hospitality</h3>
            <p className="text-[#666666] text-sm leading-relaxed">
              From our attentive waitstaff to our speedy home delivery team across Noakhali, your satisfaction is our paramount priority.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#000000] rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white">
            Ready to Taste the Royal Difference?
          </h2>
          <p className="text-[#E1E1E1] text-sm sm:text-base max-w-xl mx-auto">
            Order online now for swift doorstep delivery in Noakhali, or reserve a table for an exquisite dine-in evening.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/menu"
              className="px-8 py-3.5 rounded-none font-bold text-[#000000] bg-white hover:bg-[#F4ECE5] uppercase tracking-wider text-sm transition-all flex items-center gap-2"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Order Food Online</span>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-none font-semibold text-white bg-transparent hover:bg-white/10 border border-white/40 uppercase tracking-wider text-sm transition-colors"
            >
              Contact & Location
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
