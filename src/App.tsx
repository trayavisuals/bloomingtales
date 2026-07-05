/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Compass, Phone, Sparkles, MessageCircle, X, Check, Award, MapPin } from 'lucide-react';
import { INITIAL_MENU, INITIAL_REVIEWS, VIBE_THEMES, VibeTheme } from './data';
import { MenuItem, Review, Reservation } from './types';

// Child components
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import AmbianceSection from './components/AmbianceSection';
import ReviewSection from './components/ReviewSection';
import FooterSection from './components/FooterSection';
import ReservationModal from './components/ReservationModal';

export default function App() {
  // Global States
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [currentVibe, setCurrentVibe] = useState<VibeTheme>(VIBE_THEMES[0]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [alertOpen, setAlertOpen] = useState(true);

  // Handle new guest review posting
  const handleAddReview = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
  };

  // Handle successful reservation
  const handleReservationSuccess = (res: Reservation) => {
    console.log('New table reserved:', res);
    // You could also update some local statistics or log here!
  };

  const handleWhatsAppInstantBook = () => {
    const message = encodeURIComponent("Hi Blooming Tales! I'd like to book a table for today.");
    window.open(`https://wa.me/918277000000?text=${message}`, '_blank');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${currentVibe.bgColor} selection:bg-brand-500 selection:text-white`}>
      
      {/* Dynamic Promo Banner */}
      <AnimatePresence>
        {alertOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-brand-500 text-white text-center py-2.5 px-4 text-xs md:text-sm font-semibold flex items-center justify-center gap-2 relative z-50 overflow-hidden"
            id="promo-banner"
          >
            <Sparkles size={14} className="animate-spin-slow" />
            <span>🎉 Special Hype Deal: Get free Blackcurrant Cream Drink on bills above ₹300!</span>
            <button
              onClick={() => setAlertOpen(false)}
              className="absolute right-3 top-2 hover:bg-brand-600 rounded-full p-0.5 transition"
              aria-label="Dismiss banner"
              id="dismiss-banner-btn"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Navigation Bar */}
      <nav 
        className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-brand-100/40 px-4 md:px-8 py-4 transition-all duration-300"
        id="navbar"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <a href="#hero-section" className="flex items-center gap-2 hover:opacity-90 transition">
            <span className="text-2xl animate-pulse">🌸</span>
            <div className="flex flex-col">
              <span className="font-serif font-black text-gray-900 text-base md:text-lg leading-none">Blooming Tales</span>
              <span className="text-[10px] text-brand-600 font-mono tracking-wider font-bold">GOOD FOOD, NO FUSS</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#about-section" className="text-xs md:text-sm text-gray-600 hover:text-brand-500 font-medium transition duration-200">Our Story</a>
            <a href="#menu-section" className="text-xs md:text-sm text-gray-600 hover:text-brand-500 font-medium transition duration-200">Menu Favorites</a>
            <a href="#ambiance-section" className="text-xs md:text-sm text-gray-600 hover:text-brand-500 font-medium transition duration-200">The Vibe</a>
            <a href="#reviews-section" className="text-xs md:text-sm text-gray-600 hover:text-brand-500 font-medium transition duration-200">Guest Love</a>
            <a href="#contact-section" className="text-xs md:text-sm text-gray-600 hover:text-brand-500 font-medium transition duration-200">Find Us</a>
          </div>

          {/* CTA Group */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleWhatsAppInstantBook}
              className="px-3 py-1.5 md:px-4 md:py-2 border border-brand-100 bg-brand-50 text-brand-600 hover:bg-brand-100 hover:text-brand-700 font-semibold text-xs rounded-full transition duration-300 flex items-center gap-1 cursor-pointer"
              id="nav-wa-btn"
            >
              <MessageCircle size={14} />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
            <button
              onClick={() => setIsReservationOpen(true)}
              className="px-3.5 py-1.5 md:px-4.5 md:py-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs rounded-full shadow-md shadow-brand-100 transition duration-300 cursor-pointer"
              id="nav-reserve-btn"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Module */}
      <HeroSection 
        onOpenReservation={() => setIsReservationOpen(true)} 
        vibeBg={currentVibe.bgColor}
        vibeCard={currentVibe.cardColor}
      />

      {/* Our Story / About Section */}
      <AboutSection vibeCard={currentVibe.cardColor} />

      {/* Menu Highlights Grid with interactive Tray ordering */}
      <MenuSection 
        menuItems={menuItems} 
        vibeCard={currentVibe.cardColor}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Ambiance Module with Interactive Mood Selection */}
      <AmbianceSection 
        currentTheme={currentVibe}
        themes={VIBE_THEMES}
        onSelectTheme={(theme) => setCurrentVibe(theme)}
        vibeCard={currentVibe.cardColor}
        vibeText={currentVibe.textColor}
      />

      {/* Customer Review Section with custom writing feedback */}
      <ReviewSection 
        reviews={reviews} 
        onAddReview={handleAddReview}
        vibeBg={currentVibe.bgColor}
        vibeCard={currentVibe.cardColor}
      />

      {/* Contact Section / Footer */}
      <FooterSection 
        onOpenReservation={() => setIsReservationOpen(true)} 
        vibeCard={currentVibe.cardColor}
      />

      {/* Booking Portal Dialog Modal */}
      <ReservationModal 
        isOpen={isReservationOpen} 
        onClose={() => setIsReservationOpen(false)}
        onSubmitSuccess={handleReservationSuccess}
      />
    </div>
  );
}
