import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Users,
  Music,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Mic2,
  UtensilsCrossed
} from 'lucide-react';

const EVENTS = [
  {
    id: 1,
    month: 'JAN',
    day: '18',
    category: 'Tasting Nights',
    title: 'Winter Royal Kacchi & Saffron Tasting',
    time: '7:00 PM – 10:30 PM',
    location: 'Main Dining Hall · Maijdee Court',
    status: 'Booking Open',
    description:
      'An intimate five-course evening celebrating heirloom Mughlai recipes, slow-steamed mutton kacchi, and warm spiced mocktails.',
  },
  {
    id: 2,
    month: 'FEB',
    day: '07',
    category: 'Live Music',
    title: 'Acoustic Night at the Lounge',
    time: '7:30 PM – 11:00 PM',
    location: 'VIP Terrace & Lounge',
    status: 'Booking Open',
    description:
      'Unwind with live acoustic sets, charcoal grill platters, and handcrafted zero-proof cocktails beneath soft amber lighting.',
  },
  {
    id: 3,
    month: 'FEB',
    day: '21',
    category: 'Community',
    title: 'Heritage Food & Tea Afternoon',
    time: '3:00 PM – 6:30 PM',
    location: 'Royal Lounge Courtyard',
    status: 'Limited Seats',
    description:
      'A cultural gathering pairing traditional Bangladeshi snacks, artisan sweets, and storytelling over slow-brewed tea.',
  },
  {
    id: 4,
    month: 'MAR',
    day: '14',
    category: 'Pop-Ups',
    title: 'Chef’s Charcoal Grill Pop-Up',
    time: '6:30 PM – 11:00 PM',
    location: 'Rooftop Terrace · Town Hall More',
    status: 'Coming Soon',
    description:
      'Open-flame skewers, smoky steak strips, and limited-edition spice glazes crafted live in collaboration with guest grill masters.',
  },
];

const COLLABORATIONS = [
  {
    icon: Handshake,
    tag: 'Brand Pop-Ups',
    title: 'Artisan Coffee, Dessert & Mocktail Collaborations',
    description:
      'We open our space to local roasters, chocolatiers, and bakers for weekend tasting counters and limited-edition seasonal menus.',
  },
  {
    icon: Mic2,
    tag: 'Creators & Media',
    title: 'Food Walks, Supper Clubs & Cultural Hosts',
    description:
      'Partner with us for curated tasting tables, photography evenings, and story-led social experiences across Noakhali.',
  },
  {
    icon: Users,
    tag: 'Corporate & Campus',
    title: 'Private Mixers, Launches & Alumni Nights',
    description:
      'Reserve our dining hall or private alcoves for product launches, team dinners, and milestone community gatherings.',
  },
];

const PAST_HIGHLIGHTS = [
  {
    title: 'Winter Feast Night',
    subtitle: '140+ Guests · Sold Out',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Charcoal & Flame Showcase',
    subtitle: 'Chef Collaboration',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Zero-Proof Mixology Evening',
    subtitle: 'Mocktail Bar Pop-Up',
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=900&auto=format&fit=crop',
  },
  {
    title: 'Private Family Gala',
    subtitle: 'Bespoke Multi-Course',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop',
  },
];

const EVENT_FILTERS = ['All', 'Tasting Nights', 'Live Music', 'Pop-Ups', 'Community'];

const CollaborationsEvents = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [proposal, setProposal] = useState({
    name: '',
    contact: '',
    type: 'Brand Pop-Up',
    timeframe: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredEvents =
    selectedFilter === 'All'
      ? EVENTS
      : EVENTS.filter((event) => event.category === selectedFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F4ECE5] text-[#202020]">
      {/* 1. Editorial Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="border-b border-black/15 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#6D7D5A]">
              <Sparkles className="w-4 h-4" /> Gatherings & Partnerships
            </span>
            <h1 className="font-['Cinzel'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#000000] leading-tight">
              Collaborations & Events
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#666666] max-w-md leading-relaxed">
            Seasonal tasting nights, live acoustic evenings, pop-ups, and creative partnerships hosted at Royal Lounge in Maijdee Court.
          </p>
        </div>
      </section>

      {/* 2. Featured Upcoming Event Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-black/10 bg-[#202020] shadow-sm">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-white space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#AD6D4C] text-white text-[11px] font-bold uppercase tracking-[0.18em]">
                Next Gathering
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-[#E1E1E1] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#AD6D4C]" /> 18 January · 7:00 PM
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold text-white leading-snug">
                Winter Royal Kacchi & Saffron Tasting Night
              </h2>
              <p className="text-sm sm:text-base text-[#E1E1E1] leading-relaxed">
                Reserve a seat for our curated five-course tasting table featuring sealed-pot mutton Dum Kacchi, smoked kebab skewers, saffron firni, and seasonal mocktails.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#000000] hover:bg-[#F4ECE5] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Reserve Your Seat</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#collab-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Partner With Us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] sm:min-h-[380px] bg-[#EDE4DC]">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop"
              alt="Upcoming Royal Lounge tasting night"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Filterable Upcoming Events Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
              Event Calendar
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] mt-1">
              Upcoming Experiences
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {EVENT_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-[#202020] text-white'
                      : 'bg-white text-[#202020] border border-black/10 hover:border-black/30'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl border border-black/10 p-6 sm:p-7 flex flex-col md:flex-row md:items-center gap-6 hover:border-black/25 hover:shadow-md transition-all"
            >
              {/* Date Block */}
              <div className="w-20 h-20 rounded-2xl bg-[#F4ECE5] border border-black/10 flex flex-col items-center justify-center shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#AD6D4C]">
                  {event.month}
                </span>
                <span className="font-['Cinzel'] text-3xl font-bold text-[#000000] leading-none mt-1">
                  {event.day}
                </span>
              </div>

              {/* Event Info */}
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#6D7D5A]/15 text-[#4A563C]">
                    {event.category}
                  </span>
                  <span className="text-[11px] font-semibold text-[#666666]">
                    {event.status}
                  </span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#000000]">
                  {event.title}
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">
                  {event.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#202020]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#AD6D4C]" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6D7D5A]" /> {event.location}
                  </span>
                </div>
              </div>

              {/* Action */}
              <div className="shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#202020] text-[#202020] hover:bg-[#202020] hover:text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Collaboration Formats on Soft Linen Band */}
      <section className="bg-[#EDE4DC] border-y border-black/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
              Work With Us
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000]">
              Ways to Collaborate
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLABORATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-black/10 p-8 space-y-5 hover:border-black/25 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F4ECE5] flex items-center justify-center text-[#202020]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D7D5A]">
                      {item.tag}
                    </span>
                    <h3 className="font-['Cinzel'] text-xl font-bold text-[#000000] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#666666] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Past Highlights Strip (Solid Black Band) */}
      <section className="bg-[#000000] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AD6D4C]">
                <Music className="w-4 h-4" /> Archive
              </span>
              <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-white mt-1">
                Past Highlights
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#AAAAAA]">
              Memorable Evenings
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAST_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#202020]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end p-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#AD6D4C]">
                      {item.subtitle}
                    </p>
                    <h3 className="font-['Cinzel'] text-lg font-semibold text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Collaboration Proposal Form */}
      <section id="collab-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
              <UtensilsCrossed className="w-3.5 h-3.5" /> Start a Conversation
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] leading-tight">
              Pitch a Collaboration or Private Event
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Whether you are planning a weekend pop-up, a live music evening, a brand activation, or a private celebration, tell us what you have in mind.
            </p>
            <div className="pt-2 text-sm text-[#202020] space-y-2">
              <p>
                <span className="text-[#666666]">Email:</span>{' '}
                <a href="mailto:royalloungethe@gmail.com" className="font-semibold hover:text-[#6D7D5A]">
                  royalloungethe@gmail.com
                </a>
              </p>
              <p>
                <span className="text-[#666666]">Venue:</span> Public Library Bhavan (4th Floor &amp; Rooftop), Town Hall More, Maizdee Court, Noakhali
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-black/10 p-7 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#6D7D5A]/15 text-[#4A563C] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-['Cinzel'] text-2xl font-bold text-[#000000]">
                  Proposal Submitted
                </h3>
                <p className="text-sm sm:text-base text-[#666666] max-w-md mx-auto">
                  Thank you, <strong className="text-[#000000]">{proposal.name || 'Partner'}</strong>. Our events team will review your <strong className="text-[#000000]">{proposal.type}</strong> idea and follow up shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#202020] text-xs font-semibold uppercase tracking-wider text-[#202020] hover:bg-[#202020] hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Proposal
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-['Cinzel'] text-2xl font-bold text-[#000000]">
                  Collaboration Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Name / Brand *
                    </label>
                    <input
                      type="text"
                      required
                      value={proposal.name}
                      onChange={(e) => setProposal({ ...proposal, name: e.target.value })}
                      placeholder="Your name or organization"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Email or Phone *
                    </label>
                    <input
                      type="text"
                      required
                      value={proposal.contact}
                      onChange={(e) => setProposal({ ...proposal, contact: e.target.value })}
                      placeholder="email@example.com or 01XXX..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Collaboration Type
                    </label>
                    <select
                      value={proposal.type}
                      onChange={(e) => setProposal({ ...proposal, type: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] focus:outline-hidden focus:border-[#202020]"
                    >
                      <option>Brand Pop-Up</option>
                      <option>Live Music / Cultural Event</option>
                      <option>Creator / Media Feature</option>
                      <option>Corporate / Private Hosting</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      Preferred Timeframe
                    </label>
                    <input
                      type="text"
                      value={proposal.timeframe}
                      onChange={(e) => setProposal({ ...proposal, timeframe: e.target.value })}
                      placeholder="e.g. Late February 2026"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                    Tell Us About Your Idea *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={proposal.details}
                    onChange={(e) => setProposal({ ...proposal, details: e.target.value })}
                    placeholder="Share concept details, expected attendance, or goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4ECE5] border border-black/15 text-sm text-[#000000] placeholder-[#666666] focus:outline-hidden focus:border-[#202020] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#202020] hover:bg-black text-white text-sm font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  Submit Proposal
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollaborationsEvents;
