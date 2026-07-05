import React from 'react';
import { motion } from 'motion/react';
import { Compass, Zap, MapPin, Eye } from 'lucide-react';
import { VibeTheme } from '../data';

interface AmbianceSectionProps {
  currentTheme: VibeTheme;
  themes: VibeTheme[];
  onSelectTheme: (theme: VibeTheme) => void;
  vibeCard?: string;
  vibeText?: string;
}

export default function AmbianceSection({ 
  currentTheme, 
  themes, 
  onSelectTheme,
  vibeCard = 'bg-white',
  vibeText = 'text-gray-800'
}: AmbianceSectionProps) {
  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto" id="ambiance-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column: High-impact description and vibe triggers */}
        <div className="space-y-6">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="px-3 py-1 bg-brand-100 text-brand-600 rounded-full text-xs font-semibold tracking-wider uppercase font-display"
            >
              The Vibe
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif font-black mt-3 leading-tight"
            >
              A Budget Hangout That Doesn't Feel Budget
            </motion.h2>
          </div>

          <p className={`${vibeText} text-sm md:text-base leading-relaxed`}>
            Casual, colourful, and made for quick bites or long hangouts with friends — Blooming Tales has built a loyal following in BTM Layout for its value and flavour. Whether you are typing away on your laptop during a quiet afternoon or laughing with 5 friends over hot vada pav plates at 8 PM, we’ve got your mood sorted.
          </p>

          {/* Interactive Vibe Swapper */}
          <div className={`${vibeCard} p-6 rounded-3xl border border-brand-100/60 shadow-md space-y-4`}>
            <div className="flex items-center gap-2">
              <Compass className="text-brand-500 animate-spin-slow" size={20} />
              <h4 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wider">
                Interactive Vibe Swapper
              </h4>
            </div>
            
            <p className="text-xs text-gray-500">
              Blooming Tales changes its colours and energy throughout the day. Click below to experience different times of day inside our BTM space!
            </p>

            <div className="grid grid-cols-3 gap-2.5" id="vibe-selectors">
              {themes.map((theme) => {
                const isSelected = currentTheme.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => onSelectTheme(theme)}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 transition-all duration-300 cursor-pointer border ${
                      isSelected
                        ? 'bg-brand-500 border-brand-600 text-white shadow-md shadow-brand-200 scale-103'
                        : 'bg-brand-50/50 border-brand-100/30 text-brand-900 hover:bg-brand-100/70'
                    }`}
                    id={`vibe-btn-${theme.id}`}
                  >
                    <span className="text-xl">{theme.emoji}</span>
                    <span className="text-[10px] md:text-xs font-bold leading-none">{theme.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Vibe Status Indicator */}
            <div className="bg-brand-50/40 p-3 rounded-xl border border-brand-100/40 flex items-start gap-2.5">
              <Zap size={14} className="text-brand-500 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs font-bold text-brand-900 block">Current Mood Energy:</span>
                <span className="text-xs text-gray-600 italic">"{currentTheme.vibeText}"</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Dynamic visual frame matching the selected vibe */}
        <div className="relative">
          {/* Main frame */}
          <div className="aspect-4/3 md:aspect-16/11 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 relative group">
            {/* Vibe image overlay with animation */}
            <motion.img
              key={currentTheme.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={currentTheme.image}
              alt={currentTheme.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* Vibe overlay label */}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl text-white flex items-center gap-2">
              <span className="text-lg">{currentTheme.emoji}</span>
              <span className="text-xs font-semibold font-display tracking-wide">{currentTheme.name}</span>
            </div>

            {/* Location highlight overlay */}
            <div className="absolute top-4 right-4 bg-brand-500 text-white px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 backdrop-blur-xs">
              <MapPin size={10} />
              BTM, Bengaluru
            </div>
          </div>

          {/* Styled background blob to anchor the visual */}
          <div className="absolute -inset-4 bg-brand-100/30 rounded-3xl -z-10 blur-xl animate-pulse" />
        </div>
      </div>
    </section>
  );
}
