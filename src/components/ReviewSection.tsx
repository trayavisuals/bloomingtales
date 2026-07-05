import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageCircle, Send, Award, Heart, CheckCircle } from 'lucide-react';
import { Review } from '../types';

interface ReviewSectionProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
  vibeBg?: string;
  vibeCard?: string;
}

export default function ReviewSection({ reviews, onAddReview, vibeBg = 'bg-brand-50', vibeCard = 'bg-white' }: ReviewSectionProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [tag, setTag] = useState('Happy Foodie');
  const [hoverRating, setHoverRating] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate average rating
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    const newReview: Review = {
      id: 'r-' + Date.now(),
      name,
      rating,
      text,
      date: 'Just now',
      tag: tag || 'Happy Foodie'
    };

    onAddReview(newReview);
    setIsSuccess(true);
    setName('');
    setText('');
    setRating(5);
    setTag('Happy Foodie');

    setTimeout(() => {
      setIsSuccess(false);
    }, 4000);
  };

  const tagOptions = [
    'Korean Buns Fan', 
    'Spicy Lover', 
    'BTM Local', 
    'Chaotic Foodie', 
    'Dessertarian', 
    'Budget Explorer'
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto" id="reviews-section">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-3 py-1 bg-brand-100 text-brand-600 rounded-full text-xs font-semibold tracking-wider uppercase font-display"
        >
          Customer Love
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif font-black mt-3 text-gray-900"
        >
          Flavours Worth the Buzz
        </motion.h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          See why BTM’s food lovers keep returning to Blooming Tales for comfort bites.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Overall stats & review submission */}
        <div className="lg:col-span-5 space-y-6">
          {/* Rating Summary */}
          <div className={`${vibeCard} p-6 rounded-3xl border border-brand-100 shadow-md flex items-center justify-between`}>
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Aggregate Rating</h4>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-extrabold text-gray-900 font-display">{avgRating}</span>
                <span className="text-sm text-gray-500">/ 5.0</span>
              </div>
              <div className="flex items-center gap-1 mt-2 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star 
                    key={s} 
                    size={16} 
                    fill={s <= Math.round(parseFloat(avgRating)) ? 'currentColor' : 'none'} 
                    className="stroke-amber-500" 
                  />
                ))}
                <span className="text-xs text-gray-600 ml-1">({reviews.length} total reviews)</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500">
              <Heart size={32} className="fill-brand-100" />
            </div>
          </div>

          {/* Leave a review form */}
          <div className={`${vibeCard} p-6 rounded-3xl border border-brand-100 shadow-lg relative overflow-hidden`}>
            <h3 className="font-display font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
              <MessageCircle size={18} className="text-brand-500" />
              Spill Your Tales!
            </h3>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-10"
                  id="review-success-feedback"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-2">
                    <CheckCircle size={28} />
                  </div>
                  <h4 className="font-display font-semibold text-gray-900">Thank you for sharing!</h4>
                  <p className="text-xs text-gray-500 mt-1">Your review has been dynamically added to the guest board below.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4" id="add-review-form">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Preeti Nair"
                  className="w-full px-3 py-2 text-sm border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none bg-brand-50/20"
                  id="rev-name"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Vibe Badge</label>
                  <select
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none bg-brand-50/20"
                    id="rev-tag"
                  >
                    {tagOptions.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rating</label>
                  <div className="flex items-center gap-1 h-9">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-amber-500 hover:scale-115 transition focus:outline-none cursor-pointer"
                        aria-label={`Rate ${s} stars`}
                        id={`star-btn-${s}`}
                      >
                        <Star
                          size={18}
                          fill={(hoverRating || rating) >= s ? 'currentColor' : 'none'}
                          className="stroke-amber-500"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">What did you love?</label>
                <textarea
                  required
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="e.g. The Peri Peri Vada Pav twist was spicy, buttery, and incredibly pocket-friendly. A must visit in BTM Layout!"
                  className="w-full px-3 py-2 text-sm border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none bg-brand-50/20 resize-none"
                  id="rev-text"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-display font-medium py-2.5 rounded-xl transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow shadow-brand-100 text-sm"
                id="submit-review-btn"
              >
                <Send size={14} />
                Post on Guest Board
              </button>
            </form>
          </div>
        </div>

        {/* Right: Guest feedback boards */}
        <div className="lg:col-span-7 space-y-4">
          <h4 className="font-display font-bold text-gray-900 flex items-center gap-2 text-md">
            <Award size={18} className="text-brand-500" />
            Live Guest Feed ({reviews.length})
          </h4>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar" id="reviews-list-container">
            <AnimatePresence initial={false}>
              {reviews.map((review, idx) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`${vibeCard} p-5 rounded-2xl border border-brand-100/60 shadow-xs relative`}
                  id={`review-card-${review.id}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-display font-bold text-gray-900 text-sm">{review.name}</h5>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 bg-brand-50 text-[10px] text-brand-600 font-semibold rounded-md">
                          {review.tag}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">{review.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          size={12} 
                          fill={s <= review.rating ? 'currentColor' : 'none'} 
                          className="stroke-amber-500"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 text-xs md:text-sm mt-3 leading-relaxed">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
