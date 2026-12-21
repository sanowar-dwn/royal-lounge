import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Users,
  Calendar,
  Phone,
  Check,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Heart,
  PartyPopper,
  Home as HomeIcon,
  MapPin
} from 'lucide-react';

const OCCASIONS = [
  {
    title: 'Weddings & Holud',
    desc: 'Sealed-pot Dum Kacchi, royal platters, and live kebab stations tailored for grand family celebrations.',
    icon: Heart,
  },
  {
    title: 'Corporate Events',
    desc: 'Refined lunch boxes, executive buffets, and refreshment trays for meetings, seminars, and launches.',
    icon: Building2,
  },
  {
    title: 'Private Celebrations',
    desc: 'Birthdays, anniversaries, and intimate dinners with curated multi-course spreads and handcrafted mocktails.',
    icon: PartyPopper,
  },
  {
    title: 'Family Feasts',
    desc: 'Effortless home gatherings served hot in insulated chafing trays with generous portions for every guest.',
    icon: HomeIcon,
  },
];

const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver Feast',
    tagline: 'Ideal for intimate gatherings & office lunches',
    price: '৳550',
    unit: 'per guest',
    minGuests: 'Min. 25 guests',
    featured: false,
    items: [
      '1 Welcome Mocktail or Soft Drink',
      'Chicken Dum Biryani or Morog Polao',
      'Chicken Tikka or Shami Kebab',
      'Borhani, Raita & Fresh Salad',
      'Traditional Firni Dessert',
      'Disposable Eco-Grade Serveware',
    ],
  },
  {
    id: 'royal',
    name: 'Royal Signature',
    tagline: 'Our most-requested spread for weddings & milestones',
    price: '৳890',
    unit: 'per guest',
    minGuests: 'Min. 40 guests',
    featured: true,
    items: [
      '2 Signature Handcrafted Mocktails',
      'Mutton Dum Kacchi Biryani (Saffron Aged Basmati)',
      'Beef Rezala & Charcoal Chicken Malai Kebab',
      'Crispy Prawn Tempura Starter',
      'Shahi Tukda & Saffron Firni Duo',
      'Insulated Chafing Setup & Dedicated Staff',
    ],
  },
  {
    id: 'grand',
    name: 'Grand Banquet',
    tagline: 'Full-service luxury catering for large celebrations',
    price: '৳1,290',
    unit: 'per guest',
    minGuests: 'Min. 80 guests',
    featured: false,
    items: [
      'Live Mocktail & Artisan Coffee Counter',
      'Live Charcoal Grill & Kebab Station',
      'Mutton Kacchi, Smoked Steak Platter & Fish Fry',
      'Full Starter Trio & Naan Basket',
      'Curated Dessert Table (3 Royal Sweets)',
      'Full Event Styling, Crockery & Service Crew',
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Share Your Event',
    desc: 'Tell us your date, venue, guest count, and preferred cuisine style through our inquiry form or hotline.',
  },
  {
    num: '02',
    title: 'Curate the Menu',
    desc: 'Our culinary team customizes every course, spice level, and dietary request to match your gathering.',
  },
  {
    num: '03',
    title: 'Fresh Preparation',
    desc: 'Dishes are slow-cooked on the day of your event with pure ghee, saffron, and hand-selected cuts.',
  },
  {
    num: '04',
    title: 'Seamless Service',
    desc: 'Arriving hot and on schedule — with optional live counters and gracious Royal Lounge service staff.',
  },
];

const Catering = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventDate: '',
    guests: '50',
    eventType: 'Wedding / Holud',
    packageName: 'Royal Signature',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelectPackage = (pkgName) => {
    setFormData((prev) => ({ ...prev, packageName: pkgName }));
    const el = document.getElementById('catering-inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F4ECE5] text-[#202020]">
      {/* 1. Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D7D5A]/15 text-[#4A563C] text-xs font-bold uppercase tracking-[0.2em]">
              <UtensilsCrossed className="w-3.5 h-3.5" /> Events & Catering
            </span>
            <h1 className="font-['Cinzel'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#000000] leading-[1.12]">
              Bespoke Catering for Memorable Gatherings
            </h1>
            <p className="text-base sm:text-lg text-[#666666] leading-relaxed max-w-xl">
              From intimate family dinners to grand weddings and corporate banquets across Noakhali, Royal Lounge brings slow-cooked Mughlai artistry and polished service straight to your venue.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catering-inquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#202020] hover:bg-black text-white text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#202020] text-[#202020] hover:bg-[#202020] hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Browse Menu</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-black/10 shadow-xl bg-white">
              <div className="aspect-[16/11] overflow-hidden bg-[#EDE4DC]">
                <img
                  src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1400&auto=format&fit=crop"
                  alt="Royal Lounge catering banquet spread"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#202020] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <span className="flex items-center gap-2 font-semibold">
                  <Users className="w-4 h-4 text-[#AD6D4C]" /> Serving 25 to 500+ Guests
                </span>
                <span className="text-[#E1E1E1]">Custom Menus · Full Setup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Occasion Types Strip on Soft Linen Band */}
      <section className="bg-[#EDE4DC] border-y border-black/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
              Every Occasion
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
              Tailored For How You Gather
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OCCASIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-black/10 space-y-4 hover:border-black/25 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F4ECE5] flex items-center justify-center text-[#202020]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-['Cinzel'] text-lg font-bold text-[#000000]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Catering Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
            Curated Menus
          </span>
          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
            Catering Packages
          </h2>
          <p className="text-sm sm:text-base text-[#666666]">
            Every package can be customized with vegetarian options, spice preferences, and add-on live stations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between border transition-all ${
                pkg.featured
                  ? 'bg-[#202020] text-white border-[#202020] shadow-xl lg:-translate-y-2'
                  : 'bg-white text-[#202020] border-black/10 hover:border-black/25'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`font-['Cinzel'] text-2xl font-bold ${
                        pkg.featured ? 'text-white' : 'text-[#000000]'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        pkg.featured ? 'text-[#E1E1E1]' : 'text-[#666666]'
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                  </div>
                  {pkg.featured && (
                    <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6D7D5A] text-white text-[10px] font-bold uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" /> Popular
                    </span>
                  )}
                </div>

                <div
                  className={`pb-6 border-b ${
                    pkg.featured ? 'border-white/15' : 'border-black/10'
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-['Cinzel'] text-4xl font-bold ${
                        pkg.featured ? 'text-white' : 'text-[#000000]'
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-xs uppercase tracking-wider ${
                        pkg.featured ? 'text-[#E1E1E1]' : 'text-[#666666]'
                      }`}
                    >
                      {pkg.unit}
                    </span>
                  </div>
                  <p
                    className={`text-xs font-semibold mt-1.5 ${
                      pkg.featured ? 'text-[#AD6D4C]' : 'text-[#6D7D5A]'
                    }`}
                  >
                    {pkg.minGuests}
                  </p>
                </div>

                <ul className="space-y-3">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-[#AD6D4C]' : 'text-[#6D7D5A]'
                        }`}
                      />
                      <span className={pkg.featured ? 'text-[#E1E1E1]' : 'text-[#202020]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    pkg.featured
                      ? 'bg-white text-[#000000] hover:bg-[#F4ECE5]'
                      : 'bg-[#202020] text-white hover:bg-black'
                  }`}
                >
                  Select {pkg.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How It Works (Solid Black Band) */}
      <section className="bg-[#000000] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
              Simple Process
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white mt-1">
              How Catering Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="space-y-3 border-t border-white/20 pt-6">
                <span className="font-['Cinzel'] text-3xl font-bold text-[#AD6D4C]">
                  {step.num}
                </span>
                <h3 className="font-['Cinzel'] text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#E1E1E1] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Catering Inquiry Form */}
      <section id="catering-inquiry" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
              Book Your Date
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] leading-tight">
              Plan Your Event With Our Catering Team
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Share your event details and we will respond within 24 hours with a tailored proposal, tasting options, and transparent pricing.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-black/10">
                <Phone className="w-5 h-5 text-[#AD6D4C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                    Catering Hotline
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href="tel:+8801711654678"
                      className="text-base font-bold text-[#000000] hover:text-[#6D7D5A] transition-colors"
                    >
                      +880 1711-654678
                    </a>
                    <a
                      href="tel:+8801829977113"
                      className="text-base font-bold text-[#000000] hover:text-[#6D7D5A] transition-colors"
                    >
                      +880 1829-977113
                    </a>
                    <a
                      href="tel:09655665566"
                      className="text-base font-bold text-[#000000] hover:text-[#6D7D5A] transition-colors"
                    >
                      09655-665566
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-black/10">
                <MapPin className="w-5 h-5 text-[#6D7D5A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                    Service Area
                  </p>
                  <p className="text-sm font-medium text-[#000000]">
                    Maijdee Court, Sonapur, Housing Estate, Chaumuhani & greater Noakhali
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-black/10">
                <Calendar className="w-5 h-5 text-[#202020] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#666666]">
                    Advance Notice
                  </p>
                  <p className="text-sm font-medium text-[#000000]">
                    At least 48 hours for small orders · 1–2 weeks for weddings & banquets
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-black/10 p-7 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#6D7D5A]/15 text-[#4A563C] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-['Cinzel'] text-2xl font-bold text-[#000000]">
                  Inquiry Received
                </h3>
                <p className="text-sm sm:text-base text-[#666666] max-w-md mx-auto">
                  Thank you, <strong className="text-[#000000]">{formData.name || 'Guest'}</strong>. Our catering coordinator will contact you shortly regarding your <strong className="text-[#000000]">{formData.packageName}</strong> request for {formData.guests} guests.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-[#202020] text-xs font-semibold uppercase tracking-wider text-[#202020] hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-['Cinzel'] text-2xl font-bold text-[#000000] mb-1">
                  Request a Custom Quote
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="01XXX-XXXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Estimated Guests *
                    </label>
                    <input
                      type="number"
                      min="15"
                      required
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Event Type
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden focus:border-[#202020]"
                    >
                      <option>Wedding / Holud</option>
                      <option>Corporate Event</option>
                      <option>Birthday / Private Party</option>
                      <option>Family Feast</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Preferred Package
                    </label>
                    <select
                      value={formData.packageName}
                      onChange={(e) => setFormData({ ...formData, packageName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden focus:border-[#202020]"
                    >
                      <option>Silver Feast</option>
                      <option>Royal Signature</option>
                      <option>Grand Banquet</option>
                      <option>Custom Menu</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                    Venue & Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Share venue address, preferred dishes, live stations, or dietary notes..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#202020] hover:bg-black text-white text-sm font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  Send Catering Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catering;
