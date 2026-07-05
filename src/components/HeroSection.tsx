import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Compass, MessageSquare, ArrowDown, ShieldAlert, Sparkles, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onOpenReservation: () => void;
  vibeBg?: string;
  vibeCard?: string;
}

export default function HeroSection({ onOpenReservation, vibeBg = 'bg-brand-50', vibeCard = 'bg-white' }: HeroSectionProps) {
  return (
    <header className="relative py-20 md:py-32 overflow-hidden flex flex-col justify-center items-center text-center px-4 md:px-8" id="hero-section">
      {/* Decorative floral blobs for 'Blooming Tales' thematic aesthetics */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-brand-100 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />

      {/* Trust Highlight */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-100 text-brand-700 text-xs font-semibold rounded-full uppercase tracking-wider mb-6 font-display shadow-xs border border-brand-200/50"
        id="hero-trust-badge"
      >
        <Sparkles size={12} className="fill-brand-500 stroke-brand-500 animate-pulse" />
        <span>BTM’s No.1 Cozy Street-Food Hub</span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black text-gray-900 tracking-tight max-w-4xl leading-11 md:leading-16"
        id="hero-headline"
      >
        Blooming Tales — <span className="text-brand-500 bg-linear-to-r from-brand-500 to-rose-600 bg-clip-text text-transparent">Good Food, No Fuss</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl mt-6 leading-relaxed"
        id="hero-subheadline"
      >
        A budget-friendly cafe & restaurant in BTM Layout, Bengaluru. Bold street-food twists, hot garlic comfort, and cold fresh cream sips.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 w-full sm:w-auto"
        id="hero-ctas"
      >
        <button
          onClick={onOpenReservation}
          className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white font-display font-semibold py-4 px-8 rounded-full shadow-lg shadow-brand-100 hover:shadow-xl hover:scale-102 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          id="hero-reserve-btn"
        >
          <Calendar size={18} />
          Reserve a Table
        </button>

        <a
          href="#menu-section"
          className="w-full sm:w-auto bg-white hover:bg-brand-50 text-gray-800 font-display font-semibold py-4 px-8 rounded-full border border-gray-200 hover:border-brand-200 transition-all duration-300 flex items-center justify-center gap-2"
          id="hero-menu-link"
        >
          <Compass size={18} className="text-brand-500" />
          Explore Menu Highlights
        </a>
      </motion.div>

      {/* Core values ribbon */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl w-full border-t border-brand-100/60 pt-10 mt-16 text-center text-gray-500 text-xs sm:text-sm"
        id="hero-values-ribbon"
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-xl">💸</span>
          <div>
            <strong className="text-gray-900 block">Pocket Friendly</strong>
            <span className="text-xs">Bites starting at ₹69</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-xl">🌶️</span>
          <div>
            <strong className="text-gray-900 block">Mumbai Street Twist</strong>
            <span className="text-xs">Spicy Peri Peri Vada Pavs</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1.5 col-span-2 md:col-span-1">
          <span className="text-xl">✨</span>
          <div>
            <strong className="text-gray-900 block">Cosy Korean Buns</strong>
            <span className="text-xs">Soft pull-apart cream cheese</span>
          </div>
        </div>
      </motion.div>

      {/* Tiny anchor indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden md:block text-gray-400">
        <ArrowDown size={20} />
      </div>
    </header>
  );
}
