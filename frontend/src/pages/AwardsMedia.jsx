import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Trophy,
  Star,
  Newspaper,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Calendar
} from 'lucide-react';

const AWARDS = [
  {
    id: 1,
    category: 'Culinary',
    year: '2025',
    title: 'Best Heritage Dining Experience',
    issuer: 'Chattogram Division Culinary Awards',
    description:
      'Recognized for preserving slow-cooked Dum Kacchi craft and elevating traditional Mughlai recipes with modern presentation.',
    icon: Trophy,
  },
  {
    id: 2,
    category: 'Hospitality',
    year: '2025',
    title: 'Excellence in Guest Service',
    issuer: 'Bangladesh Hospitality Guild',
    description:
      'Awarded for consistently high guest satisfaction across dine-in service, family alcoves, and attentive table hosting.',
    icon: Star,
  },
  {
    id: 3,
    category: 'Culinary',
    year: '2024',
    title: 'Signature Grill & Sizzler Honor',
    issuer: 'Taste of Bengal Food Critics',
    description:
      'Celebrated for our smoking iron sizzler platters, house spice rubs, and live-flame precision.',
    icon: Sparkles,
  },
  {
    id: 4,
    category: 'Community',
    year: '2024',
    title: 'Top Local Dining Destination',
    issuer: 'Noakhali Readers Choice',
    description:
      'Voted #1 favorite family and celebration restaurant by over 12,000 diners across Maijdee Court and Sonapur.',
    icon: Award,
  },
  {
    id: 5,
    category: 'Hospitality',
    year: '2023',
    title: 'Fastest Growing Dining Brand',
    issuer: 'Southern Bengal Business Forum',
    description:
      'Honored for launching insulated citywide delivery while maintaining restaurant-grade quality and hygiene.',
    icon: Trophy,
  },
  {
    id: 6,
    category: 'Community',
    year: '2022',
    title: 'Hygiene & Kitchen Safety Seal',
    issuer: 'District Food Quality Initiative',
    description:
      'Certified for spotless kitchen standards, fresh daily sourcing, and transparent food handling practices.',
    icon: Star,
  },
];

const PRESS_FEATURES = [
  {
    id: 1,
    publication: 'The Daily Star · Food & Lifestyle',
    date: 'October 2025',
    headline: 'How Royal Lounge Quietly Redefined Fine Dining Outside Dhaka',
    excerpt:
      'In the heart of Maijdee Court, a warm linen-toned dining hall pairs old-world Mughlai patience with contemporary hospitality.',
    link: '/our-story',
  },
  {
    id: 2,
    publication: 'Dhaka Tribune · Weekend',
    date: 'July 2025',
    headline: 'Five Dishes Worth Driving to Noakhali For',
    excerpt:
      'Leading the list is the saffron-steamed Dum Kacchi and the sizzling iron steak platter served straight from charcoal flames.',
    link: '/menu',
  },
  {
    id: 3,
    publication: 'Noakhali Times',
    date: 'March 2025',
    headline: 'A Neighborhood Sanctuary Where Every Evening Feels Occasion-Worthy',
    excerpt:
      'From intimate birthdays to packed weekend dinners, Royal Lounge has become the district’s go-to gathering place.',
    link: '/contact',
  },
  {
    id: 4,
    publication: 'Taste of Bengal Journal',
    date: 'November 2024',
    headline: 'Inside the Spice Room: Roasting, Grinding & Slow-Cooking by Hand',
    excerpt:
      'A closer look at the kitchen discipline and family recipes powering over 50 signature menu items every day.',
    link: '/our-story',
  },
];

const MEDIA_HIGHLIGHTS = [
  {
    id: 1,
    tag: 'Editorial Feature',
    title: 'Behind the Sealed-Pot Dum Kacchi',
    duration: 'Photo Essay · 6 min read',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    tag: 'Atmosphere',
    title: 'Evening Service in Maijdee Court',
    duration: 'Gallery Feature · 14 photos',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    tag: 'Chef Spotlight',
    title: 'Live Flame & Charcoal Sizzlers',
    duration: 'Kitchen Story · 4 min read',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop',
  },
];

const CATEGORIES = ['All', 'Culinary', 'Hospitality', 'Community'];

const AwardsMedia = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredAwards =
    selectedCategory === 'All'
      ? AWARDS
      : AWARDS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#F4ECE5] text-[#202020]">
      {/* 1. Minimalist Editorial Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="border-b border-black/15 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#6D7D5A]">
              <Award className="w-4 h-4" /> Recognition & Press
            </span>
            <h1 className="font-['Cinzel'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#000000] leading-tight">
              Awards & Media
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#666666] max-w-md leading-relaxed">
            Milestones, honors, and editorial features celebrating Royal Lounge’s craft, kitchen standards, and hospitality in Noakhali.
          </p>
        </div>
      </section>

      {/* 2. Featured Recognition Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-black/10 shadow-sm bg-[#202020]">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-white space-y-8">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-[#6D7D5A] text-white text-[11px] font-bold uppercase tracking-[0.18em]">
                Featured Honor · 2025
              </span>
              <Trophy className="w-7 h-7 text-[#AD6D4C]" />
            </div>

            <div className="space-y-4">
              <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-bold leading-snug text-white">
                Best Heritage Dining Experience — Chattogram Division
              </h2>
              <p className="text-sm sm:text-base text-[#E1E1E1] leading-relaxed">
                Awarded by the Chattogram Division Culinary Awards for setting a new benchmark in authentic Mughlai cuisine, warm ambiance, and consistent service across regional fine dining.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-[#E1E1E1]">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#AD6D4C]" /> Awarded 2025
              </span>
              <span>Maijdee Court, Noakhali</span>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] sm:min-h-[380px] relative bg-[#EDE4DC]">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop"
              alt="Award-winning fine dining plating"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Visual Media Spotlights on Soft Linen Band */}
      <section className="bg-[#EDE4DC] border-b border-black/10 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D7D5A]">
              Featured Stories
            </span>
            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-bold text-[#000000] mt-1">
              Media Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEDIA_HIGHLIGHTS.map((media) => (
              <div
                key={media.id}
                className="group bg-white rounded-2xl overflow-hidden border border-black/10 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F4ECE5]">
                  <img
                    src={media.image}
                    alt={media.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D7D5A]">
                    {media.tag}
                  </span>
                  <h3 className="font-['Cinzel'] text-lg font-bold text-[#000000]">
                    {media.title}
                  </h3>
                  <p className="text-xs text-[#666666]">{media.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AwardsMedia;
