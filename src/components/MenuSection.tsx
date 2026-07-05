import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Plus, Minus, Search, ShoppingBag, X, Check, ArrowRight } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  menuItems: MenuItem[];
  vibeCard?: string;
  onOpenReservation: () => void;
}

export default function MenuSection({ menuItems, vibeCard = 'bg-white', onOpenReservation }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyVeg, setOnlyVeg] = useState<boolean>(false);
  const [onlySpicy, setOnlySpicy] = useState<boolean>(false);

  // Cart / WhatsApp Order Tray State
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter items
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = !onlyVeg || item.isVeg;
    const matchesSpicy = !onlySpicy || item.isSpicy;

    return matchesCategory && matchesSearch && matchesVeg && matchesSpicy;
  });

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartItemsCount = (Object.values(cart) as number[]).reduce((a, b) => a + b, 0);
  const cartTotal = (Object.entries(cart) as [string, number][]).reduce((sum, [id, qty]) => {
    const item = menuItems.find(m => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const handleSendWhatsAppOrder = () => {
    const orderDetails = (Object.entries(cart) as [string, number][])
      .map(([id, qty]) => {
        const item = menuItems.find(m => m.id === id);
        return item ? `• ${qty} x ${item.name} (₹${item.price} each)` : '';
      })
      .filter(line => line !== '')
      .join('\n');

    const message = `Hi Blooming Tales! I would like to place an order/check availability for the following items:

${orderDetails}

*Total Value:* ₹${cartTotal}
*Order Type:* Dine-in / Takeaway / Quick bite
*Preferred Time:* As soon as possible`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918277000000?text=${encodedMessage}`, '_blank');
  };

  const categories = [
    { id: 'all', label: 'All Cravings', emoji: '🍽️' },
    { id: 'vada-pav', label: 'Vada Pav twists', emoji: '🍔' },
    { id: 'buns', label: 'Sweet & Creamy Buns', emoji: '🍞' },
    { id: 'bites', label: 'Quick Street Bites', emoji: '🍟' },
    { id: 'drinks', label: 'Refreshing Drinks', emoji: '🥤' }
  ];

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto" id="menu-section">
      {/* Headings */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="px-3 py-1 bg-brand-100 text-brand-600 rounded-full text-xs font-semibold tracking-wider uppercase font-display"
        >
          Crowd Favourites
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-serif font-black mt-3 text-gray-900"
        >
          Flavours Worth the Hype
        </motion.h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Street food culture met cosy cafe bakes. Freshly prepared, loaded with spices, and easy on the pocket.
        </p>
      </div>

      {/* Interactive Toolbar: Search & Categories */}
      <div className="space-y-6 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Categories Grid/Flex */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" id="category-toggles">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full font-display font-medium text-xs md:text-sm whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-100 scale-102'
                    : 'bg-brand-50 text-brand-900/70 hover:bg-brand-100 border border-brand-100/40'
                }`}
                id={`cat-${cat.id}`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs">
            <Search size={18} className="absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-brand-100 rounded-full focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white text-sm"
              id="menu-search-input"
            />
          </div>
        </div>

        {/* Quick filters */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-gray-500 font-medium mr-1">Filter by:</span>
          <button
            onClick={() => setOnlyVeg(!onlyVeg)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer border transition duration-250 ${
              onlyVeg 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200'
            }`}
            id="filter-veg"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-600 border border-white outline-emerald-600 outline-1" />
            Vegetarian only
          </button>
          <button
            onClick={() => setOnlySpicy(!onlySpicy)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer border transition duration-250 ${
              onlySpicy 
                ? 'bg-rose-50 text-rose-700 border-rose-200' 
                : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200'
            }`}
            id="filter-spicy"
          >
            <Flame size={12} className="text-rose-600" />
            Spicy Hot
          </button>
        </div>
      </div>

      {/* Menu Cards Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="menu-items-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const itemQty = cart[item.id] || 0;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`${vibeCard} rounded-2xl overflow-hidden border border-brand-100/60 shadow-md group hover:shadow-xl transition-all duration-300 flex flex-col`}
                  id={`menu-item-${item.id}`}
                >
                  {/* Image container */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                    />
                    {/* Tags */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {item.isPopular && (
                        <span className="px-2.5 py-1 bg-amber-500/90 text-white rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 backdrop-blur-xs">
                          <Sparkles size={10} className="fill-white" />
                          Hype Favorite
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="px-2 py-1 bg-rose-600/95 text-white rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-0.5 w-fit">
                          <Flame size={10} className="fill-white" />
                          Spicy Twist
                        </span>
                      )}
                    </div>

                    {/* Vegetarian sign */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs p-1.5 rounded-lg border border-gray-100">
                      <span className={`block w-3.5 h-3.5 border-2 ${item.isVeg ? 'border-emerald-600' : 'border-rose-600'} flex items-center justify-center p-0.5`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                      </span>
                    </div>

                    {/* Custom Add Trigger */}
                    <div className="absolute bottom-3 right-3">
                      {itemQty === 0 ? (
                        <button
                          onClick={() => updateCartQty(item.id, 1)}
                          className="bg-white/95 hover:bg-brand-500 text-brand-900 hover:text-white p-2 rounded-full shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center border border-brand-100/20"
                          title="Add to order"
                          id={`add-btn-${item.id}`}
                        >
                          <Plus size={16} />
                        </button>
                      ) : (
                        <div className="bg-brand-500 text-white rounded-full flex items-center gap-2 p-1 px-2.5 shadow-lg">
                          <button
                            onClick={() => updateCartQty(item.id, -1)}
                            className="hover:scale-115 transition"
                            id={`minus-btn-${item.id}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-xs font-bold font-mono">{itemQty}</span>
                          <button
                            onClick={() => updateCartQty(item.id, 1)}
                            className="hover:scale-115 transition"
                            id={`plus-btn-${item.id}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content section */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="font-display font-bold text-gray-900 group-hover:text-brand-500 transition duration-200 text-base md:text-lg">
                          {item.name}
                        </h4>
                        <span className="font-display font-black text-brand-600 text-md whitespace-nowrap ml-2">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs md:text-sm line-clamp-2 md:line-clamp-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer card info */}
                    <div className="border-t border-brand-50 pt-3.5 mt-4 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                      <span>BTM Layout</span>
                      <span className="text-brand-500/80 bg-brand-50 px-2 py-0.5 rounded-md font-mono">₹ Budget Pricing</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-16 bg-brand-50/50 rounded-3xl border border-dashed border-brand-100" id="menu-empty-state">
          <p className="text-gray-500 font-display font-medium text-lg">No dishes match your specific search or filters.</p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setOnlyVeg(false);
              setOnlySpicy(false);
            }}
            className="text-brand-500 font-semibold underline mt-2 text-sm"
            id="reset-filters-btn"
          >
            Clear all filters and show full menu
          </button>
        </div>
      )}

      {/* Floating Cart Button & Tray */}
      {cartItemsCount > 0 && (
        <>
          {/* Floating Action Button */}
          <motion.button
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 right-6 z-40 bg-brand-500 hover:bg-brand-600 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 cursor-pointer group"
            id="floating-cart-btn"
          >
            <div className="relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2.5 -right-2.5 bg-amber-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white font-mono animate-bounce">
                {cartItemsCount}
              </span>
            </div>
            <span className="text-sm font-semibold pr-1 hidden sm:inline">Checkout Order</span>
          </motion.button>

          {/* Cart Tray Drawer */}
          <AnimatePresence>
            {isCartOpen && (
              <div className="fixed inset-0 z-50 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsCartOpen(false)}
                  className="fixed inset-0 bg-black"
                  id="cart-backdrop"
                />

                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'tween', duration: 0.3 }}
                  className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col justify-between z-10 border-l border-brand-100"
                  id="cart-tray"
                >
                  {/* Cart Header */}
                  <div className="p-6 border-b border-brand-100 flex justify-between items-center bg-brand-50">
                    <div className="flex items-center gap-2 text-brand-900">
                      <ShoppingBag className="text-brand-500" />
                      <h3 className="font-display font-bold text-lg">Your Hunger Tray</h3>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="p-1.5 rounded-full hover:bg-brand-100 text-gray-500 transition"
                      aria-label="Close tray"
                      id="close-cart-btn"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Cart Items List */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {(Object.entries(cart) as [string, number][]).map(([id, qty]) => {
                      const item = menuItems.find(m => m.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="flex gap-4 items-center border-b border-brand-50 pb-4" id={`cart-item-${id}`}>
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-xl border border-brand-50"
                          />
                          <div className="flex-1">
                            <h4 className="font-display font-bold text-sm text-gray-900">{item.name}</h4>
                            <p className="text-xs text-brand-600 font-bold mt-0.5">₹{item.price}</p>
                          </div>
                          {/* Qty controller */}
                          <div className="flex items-center gap-2 border border-brand-100/60 rounded-lg p-1 px-1.5 bg-brand-50/50">
                            <button
                              onClick={() => updateCartQty(id, -1)}
                              className="text-gray-500 hover:text-brand-500"
                              id={`cart-minus-${id}`}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-bold font-mono text-gray-800">{qty}</span>
                            <button
                              onClick={() => updateCartQty(id, 1)}
                              className="text-gray-500 hover:text-brand-500"
                              id={`cart-plus-${id}`}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Cart Footer */}
                  <div className="p-6 border-t border-brand-100 space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm text-gray-500 font-medium">Estimated Total:</span>
                      <span className="text-2xl font-black text-brand-600 font-display">₹{cartTotal}</span>
                    </div>

                    <div className="text-center text-xs text-gray-400 bg-brand-50 p-2.5 rounded-xl border border-brand-100/60">
                      💸 Budget check! No fine-dining tax, just good vibes and cheap bites.
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={handleSendWhatsAppOrder}
                        className="col-span-2 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-display font-semibold py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow"
                        id="cart-whatsapp-order-btn"
                      >
                        Ping Order on WhatsApp
                        <ArrowRight size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          onOpenReservation();
                        }}
                        className="col-span-2 w-full bg-brand-50 hover:bg-brand-100 text-brand-700 font-display text-xs font-semibold py-2.5 rounded-xl border border-brand-100 transition"
                        id="cart-reserve-instead-btn"
                      >
                        Rather Book a Table? Reserve Instead
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </section>
  );
}
