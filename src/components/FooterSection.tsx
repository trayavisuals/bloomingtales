import React from 'react';
import { MapPin, Clock, Phone, Send, ExternalLink, MessageCircle } from 'lucide-react';

interface FooterSectionProps {
  onOpenReservation: () => void;
  vibeCard?: string;
}

export default function FooterSection({ onOpenReservation, vibeCard = 'bg-white' }: FooterSectionProps) {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppChat = () => {
    const message = encodeURIComponent("Hi Blooming Tales! I'd like to check current cafe opening hours or book a table.");
    window.open(`https://wa.me/918277000000?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4 md:px-8 border-t border-brand-900/40" id="contact-section">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Brand & Mission */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <span className="font-serif font-black text-white text-xl tracking-wide">Blooming Tales</span>
          </div>
          <p className="text-xs md:text-sm text-gray-400 max-w-sm leading-relaxed">
            Bold street-food flavours, comforting baked buns, and rich cream drinks in BTM Layout. Proudly budget-friendly, passionately flavorful.
          </p>

          <div className="pt-2">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-mono">Connect With Us</span>
            <div className="flex gap-3">
              <button
                onClick={handleWhatsAppChat}
                className="p-2.5 bg-gray-800 hover:bg-[#25D366] text-gray-300 hover:text-white rounded-full transition duration-300 cursor-pointer"
                title="Chat on WhatsApp"
                id="footer-social-wa"
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Quick Navigation</h4>
          <ul className="space-y-2 text-xs md:text-sm">
            <li>
              <a href="#hero-section" className="hover:text-brand-500 transition duration-200">
                Home / Top
              </a>
            </li>
            <li>
              <a href="#about-section" className="hover:text-brand-500 transition duration-200">
                Our Story
              </a>
            </li>
            <li>
              <a href="#menu-section" className="hover:text-brand-500 transition duration-200">
                Menu Highlights
              </a>
            </li>
            <li>
              <a href="#ambiance-section" className="hover:text-brand-500 transition duration-200">
                The Vibe
              </a>
            </li>
            <li>
              <a href="#reviews-section" className="hover:text-brand-500 transition duration-200">
                Guest Reviews
              </a>
            </li>
          </ul>
        </div>

        {/* Find Us Card */}
        <div className="md:col-span-4">
          <div className="bg-gray-800/80 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h4 className="font-display font-bold text-white text-md">Find Us</h4>

            <div className="space-y-4 text-xs md:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="text-brand-500 shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="text-white block font-medium">Address:</strong>
                  <span className="text-gray-400">Mico Layout, BTM, Bengaluru, Karnataka 560076</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="text-brand-500 shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="text-white block font-medium">Hours:</strong>
                  <span className="text-gray-400">Check current hours on WhatsApp</span>
                  <button
                    onClick={handleWhatsAppChat}
                    className="text-brand-500 text-[11px] font-bold block mt-1 hover:underline flex items-center gap-1 cursor-pointer"
                    id="check-hours-wa-btn"
                  >
                    Check live hours on WhatsApp
                    <ExternalLink size={10} />
                  </button>
                </div>
              </div>
            </div>

            {/* Book Table on WhatsApp */}
            <div className="pt-2 border-t border-gray-700/60 flex flex-col gap-2">
              <button
                onClick={handleWhatsAppChat}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-display font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition text-xs shadow-md shadow-[#25d366]/10 cursor-pointer"
                id="footer-whatsapp-cta"
              >
                <Phone size={14} />
                Book a Table on WhatsApp
              </button>
              <button
                onClick={onOpenReservation}
                className="w-full bg-transparent hover:bg-gray-700 text-brand-500 hover:text-brand-400 font-display font-semibold py-2 px-4 rounded-xl border border-brand-500/30 hover:border-brand-500 transition text-xs cursor-pointer"
                id="footer-reservation-modal-btn"
              >
                Open Reservation Portal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Underbar */}
      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 gap-4">
        <span>© {currentYear} Blooming Tales Cafe. Good Food, No Fuss.</span>
        <div className="flex gap-4">
          <span className="hover:text-gray-400 transition cursor-pointer">BTM Layout, Bengaluru</span>
          <span>•</span>
          <span className="hover:text-gray-400 transition cursor-pointer">Truly Pocket-Friendly</span>
        </div>
      </div>
    </footer>
  );
}
