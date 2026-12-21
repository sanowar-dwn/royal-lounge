import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Sparkles, HeartHandshake, MapPin, Target, Eye } from 'lucide-react';

const TIMELINE = [
  {
    year: '2019',
    title: 'The First Flame',
    text: 'Opened our doors at Town Hall More in Maizdee Court with a single sealed-pot Dum Kacchi kitchen and a dream to elevate dining in Noakhali.',
  },
  {
    year: '2021',
    title: 'Private Alcoves & Lounge',
    text: 'Expanded our dining floor with warm ambient lighting, dedicated family cabins, and a handcrafted mocktail bar.',
  },
  {
    year: '2023',
    title: 'Express City Delivery',
    text: 'Launched our insulated doorstep delivery network covering Maijdee, Sonapur, Housing Estate, and Chaumuhani.',
  },
  {
    year: 'Today',
    title: 'A Local Icon',
    text: 'Serving 50+ signature dishes daily — from Mughlai biryanis and charcoal kebabs to smoking sizzlers and gourmet burgers.',
  },
];

const CHAPTERS = [
  {
    id: 'craft',
    label: 'The Craft',
    icon: Flame,
    eyebrow: 'Slow-Cooked Heritage',
    heading: 'Time, Fire & Unhurried Spice Work',
    body: 'Every signature dish starts before dawn. Whole spices are dry-roasted and stone-ground in-house, aged dairy ghee is warmed over low flame, and tender cuts marinate for hours so every bite carries depth and aroma.',
    points: [
      'Aged long-grain basmati infused with real saffron',
      'Hand-selected meats marinated overnight',
      'Zero shortcuts on sauces, reductions, or stocks',
    ],
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1200&auto=format&fit=crop',
    caption: 'Authentic Dum Kacchi sealed in traditional pots',
  },
  {
    id: 'kitchen',
    label: 'The Kitchen',
    icon: Sparkles,
    eyebrow: 'Modern Standards',
    heading: 'Traditional Recipes, Impeccable Precision',
    body: 'Our culinary team blends classic Bangladeshi and Mughlai comfort with contemporary plating and strict hygiene protocols. Whether it is a sizzling steak platter or a crispy prawn starter, consistency comes first.',
    points: [
      'Daily fresh produce and spice inventory checks',
      'Dedicated grill, tandoor, and pastry stations',
      'Made-to-order plating for dine-in and delivery',
    ],
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop',
    caption: 'Our culinary team finishing evening service',
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    icon: HeartHandshake,
    eyebrow: 'Warmth at Every Table',
    heading: 'Designed for Gathering & Celebration',
    body: 'From quiet dinners for two to lively family feasts and birthday celebrations, Royal Lounge was shaped to feel effortless, welcoming, and memorable from the first greeting to the final cup of tea.',
    points: [
      'Cozy family cabins & VIP seating alcoves',
      'Attentive, gracious service seven days a week',
      'Open daily from 11:00 AM to 11:30 PM',
    ],
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop',
    caption: 'Warm evening ambiance in Maijdee Court',
  },
];

const OurStory = () => {
  const [activeChapterId, setActiveChapterId] = useState('craft');
  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

  return (
    <div className="bg-[#F4ECE5] text-[#202020]">
      {/* 1. Asymmetric Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D7D5A]/15 text-[#4A563C] text-xs font-bold uppercase tracking-[0.2em]">
              Our Story · Est. 2019
            </span>
            <h1 className="font-['Cinzel'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#000000] leading-[1.12] tracking-tight">
              A Modern Table Rooted in Royal Tradition
            </h1>
            <p className="text-base sm:text-lg text-[#666666] leading-relaxed max-w-xl">
              We started Royal Lounge in the heart of Maijdee Court with a clear conviction: Noakhali deserves a dining destination that treats everyday meals like celebrations and heritage flavors with genuine respect.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#202020] hover:bg-black text-white text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#202020] text-[#202020] hover:bg-[#202020] hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Reserve a Table</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] max-h-[580px] w-full rounded-3xl overflow-hidden shadow-xl border border-black/10 bg-[#EDE4DC]">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop"
                alt="Royal Lounge Dining Room"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Editorial Badge */}
            <div className="hidden sm:block absolute -bottom-6 -left-6 bg-white border border-black/10 rounded-2xl p-5 shadow-lg max-w-[230px]">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#AD6D4C]">
                Maijdee Court
              </span>
              <p className="font-['Cinzel'] text-lg font-bold text-[#000000] mt-1 leading-snug">
                Fine Dining & Express Delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Horizontal Milestones Timeline on Soft Linen Band */}
      <section className="bg-[#EDE4DC] border-y border-black/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
                How We Grew
              </span>
              <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] mt-1">
                From Humble Beginnings to Today
              </h2>
            </div>
            <p className="text-sm text-[#666666] max-w-sm">
              Every milestone has been shaped by the guests, families, and celebrations that fill our dining hall.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-black/15" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="relative bg-white rounded-2xl p-6 border border-black/10 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#202020] text-white text-xs font-bold tracking-wider">
                      {item.year}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#AD6D4C]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-['Cinzel'] text-lg font-bold text-[#000000]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#666666] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Chapters: Craft / Kitchen / Hospitality */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
            What Defines Us
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
            Inside Royal Lounge
          </h2>
          {/* Tab Switcher */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 pt-3">
            {CHAPTERS.map((chapter) => {
              const Icon = chapter.icon;
              const isActive = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#202020] text-white shadow-sm'
                      : 'bg-white text-[#202020] border border-black/10 hover:border-black/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#F4ECE5]' : 'text-[#6D7D5A]'}`} />
                  <span>{chapter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chapter Card */}
        <div className="bg-white rounded-3xl border border-black/10 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
                {activeChapter.eyebrow}
              </span>
              <h3 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-[#000000] mt-2 leading-snug">
                {activeChapter.heading}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              {activeChapter.body}
            </p>
            <ul className="space-y-3 pt-2">
              {activeChapter.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#202020]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#6D7D5A] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[400px] bg-[#EDE4DC]">
            <img
              src={activeChapter.image}
              alt={activeChapter.caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6">
              <p className="text-xs sm:text-sm text-[#F4ECE5] font-medium">
                {activeChapter.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Minimalist Solid Black Quote Band */}
      <section className="bg-[#000000] text-white py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="w-14 h-0.5 bg-[#AD6D4C] mx-auto" />
          <blockquote className="font-['Cinzel'] text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.38] text-white">
            “Good food fills the table; honest hospitality turns strangers into regulars and evenings into traditions.”
          </blockquote>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#E1E1E1]">
            Food · Prestige · Memories — The Royal Lounge, Noakhali
          </p>
        </div>
      </section>

      {/* 4b. Our Mission & Our Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#6D7D5A]">
            What Guides Us
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
            Our Mission &amp; Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-10 space-y-5 shadow-xs">
            <div className="flex items-center gap-3.5">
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

          <div className="bg-[#EDE4DC] border border-black/10 rounded-3xl p-8 sm:p-10 space-y-5 shadow-xs">
            <div className="flex items-center gap-3.5">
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

      {/* 5. Bento Stats & Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Tall Feature Photo */}
          <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden border border-black/10 min-h-[300px] bg-[#EDE4DC] relative">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
              alt="Smoking charcoal sizzler"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4ECE5]">
                  Signature Experience
                </span>
                <p className="font-['Cinzel'] text-xl font-bold text-white mt-0.5">
                  Crafted Over Live Flame
                </p>
              </div>
            </div>
          </div>

          {/* Sage Stat Card */}
          <div className="rounded-3xl bg-[#6D7D5A] text-white p-7 flex flex-col justify-between min-h-[175px]">
            <span className="text-xs uppercase tracking-[0.18em] text-white/80 font-semibold">
              Menu Depth
            </span>
            <div>
              <p className="font-['Cinzel'] text-4xl font-bold">50+</p>
              <p className="text-sm text-white/90 mt-1">Signature Dishes & Drinks</p>
            </div>
          </div>

          {/* Charcoal Stat Card */}
          <div className="rounded-3xl bg-[#202020] text-white p-7 flex flex-col justify-between min-h-[175px]">
            <span className="text-xs uppercase tracking-[0.18em] text-[#E1E1E1]/75 font-semibold">
              Community
            </span>
            <div>
              <p className="font-['Cinzel'] text-4xl font-bold">50K+</p>
              <p className="text-sm text-[#E1E1E1] mt-1">Happy Guests Served</p>
            </div>
          </div>

          {/* Crisp White Stat Card */}
          <div className="rounded-3xl bg-white border border-black/10 p-7 flex flex-col justify-between min-h-[175px]">
            <span className="text-xs uppercase tracking-[0.18em] text-[#AD6D4C] font-semibold">
              Delivery Speed
            </span>
            <div>
              <p className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">30–45m</p>
              <p className="text-sm text-[#666666] mt-1">Across Maijdee & Nearby</p>
            </div>
          </div>

          {/* Square Photo */}
          <div className="rounded-3xl overflow-hidden border border-black/10 min-h-[175px] bg-[#EDE4DC]">
            <img
              src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop"
              alt="Handcrafted mocktails"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 6. Warm Closing Invitation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
              <MapPin className="w-3.5 h-3.5" /> Public Library Bhavan (4th Floor &amp; Rooftop), Town Hall More, Maizdee Court
            </span>
            <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-[#000000]">
              Come Write the Next Chapter With Us
            </h2>
            <p className="text-sm sm:text-base text-[#666666]">
              Join us for dine-in daily from 11:00 AM to 11:30 PM, or place an order online for fresh doorstep delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#202020] hover:bg-black text-white text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#202020] text-[#202020] hover:bg-[#202020] hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Visit Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
