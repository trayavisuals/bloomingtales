import React from 'react';
import { motion } from 'motion/react';
import { Store, Coins, FlameKindling, Smile } from 'lucide-react';

interface AboutSectionProps {
  vibeCard?: string;
}

export default function AboutSection({ vibeCard = 'bg-white' }: AboutSectionProps) {
  const highlights = [
    {
      icon: <Coins className="text-brand-500" size={24} />,
      title: 'Pocket-Friendly Comfort',
      description: 'Gourmet street food twists and soft baked buns crafted to satisfy cravings under ₹150.'
    },
    {
      icon: <FlameKindling className="text-brand-500" size={24} />,
      title: 'Bold Street-Style Flavours',
      description: 'Zesty tandoori masalas, African peri peri spices, and fresh sweet garlic blends.'
    },
    {
      icon: <Smile className="text-brand-500" size={24} />,
      title: 'BTM Layout Cozy Vibe',
      description: 'A charming botanical spot with pastel decorations, soft lights, and friendly smiles.'
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto" id="about-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Visual graphic & stats */}
        <div className="lg:col-span-5 order-2 lg:order-1 relative">
          <div className={`${vibeCard} p-8 rounded-3xl border border-brand-100 shadow-xl space-y-6 relative z-10`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-500">
                <Store size={22} />
              </div>
              <div>
                <h4 className="font-display font-bold text-gray-900 text-sm">Blooming Tales BTM</h4>
                <span className="text-[11px] text-gray-500">Mico Layout, Bengaluru</span>
              </div>
            </div>

            {/* Simulated interactive recipe card or cafe stat */}
            <blockquote className="border-l-4 border-brand-500 pl-4 py-1 italic text-xs md:text-sm text-gray-600">
              "We believe that awesome food shouldn’t be locked behind fine-dining tax. We want people to order, laugh, and eat without checking their bank balance twice."
              <cite className="block font-display font-bold text-gray-800 text-xs not-italic mt-2">— Founder, Blooming Tales</cite>
            </blockquote>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-brand-50">
              <div>
                <span className="text-2xl font-black text-brand-600 font-display">15k+</span>
                <span className="text-[11px] text-gray-500 block">Vada Pavs Rolled</span>
              </div>
              <div>
                <span className="text-2xl font-black text-brand-600 font-display">4.8★</span>
                <span className="text-[11px] text-gray-500 block">Local Customer Rating</span>
              </div>
            </div>
          </div>

          {/* Decorative visual block behind the card */}
          <div className="absolute top-6 -left-6 w-full h-full bg-linear-to-tr from-brand-100 to-amber-100 rounded-3xl -z-10" />
        </div>

        {/* Right Column: Copy & Highlights */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="px-3 py-1 bg-brand-100 text-brand-600 rounded-full text-xs font-semibold tracking-wider uppercase font-display"
            >
              Our Story
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif font-black text-gray-900 tracking-tight leading-tight"
            >
              Great Taste, Easy on the Pocket
            </motion.h2>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Blooming Tales brings bold street-food flavours and cafe comfort together in Mico Layout, BTM Layout. From Mumbai-style vada pav twists loaded with cheese and hot seasonings to soft, garlic-buttered Korean cream cheese buns, it’s a spot built for good food without the fine-dining price tag.
            </p>
          </div>

          {/* Core high-impact bullet items */}
          <div className="space-y-4" id="about-highlights-list">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="flex gap-4 p-4 hover:bg-brand-50/50 rounded-2xl transition duration-200"
                id={`about-highlight-${index}`}
              >
                <div className="p-2 bg-brand-50 rounded-xl h-fit shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-gray-900 text-sm md:text-base">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-xs md:text-sm mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
