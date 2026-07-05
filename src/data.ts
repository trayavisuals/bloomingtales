import { MenuItem, Review } from './types';

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Peri Peri Vada Pav',
    description: 'Crispy potato patty tossed in hot African peri-peri spices, layered with fiery chilli mayo inside soft toasted buns.',
    price: 69,
    category: 'vada-pav',
    isVeg: true,
    isSpicy: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '2',
    name: 'Korean Cream Cheese Buns',
    description: 'Freshly baked pull-apart buns drenched in sweet garlic-infused butter and stuffed with velvety, rich cream cheese.',
    price: 119,
    category: 'buns',
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '3',
    name: 'Smoky Spiced Vada Pav Twist',
    description: 'Smoked tandoori-style batata vada served with double layers of garlic chutney and crisp onion ring crowns.',
    price: 79,
    category: 'vada-pav',
    isVeg: true,
    isSpicy: true,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '4',
    name: 'Blackcurrant Cream Drink',
    description: 'Chilled wild blackcurrant crush blended with premium creamy layers, topped with whipped foam and berries.',
    price: 89,
    category: 'drinks',
    isVeg: true,
    isSpicy: false,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '5',
    name: 'Cheese Burst Masala Pav',
    description: 'Toasted buttery pav bread filled with loaded spiced potato mash, sweet onions, and an overflowing liquid cheese core.',
    price: 99,
    category: 'bites',
    isVeg: true,
    isSpicy: false,
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '6',
    name: 'Crispy Peri Peri Fries',
    description: 'Golden-brown double-fried potato fingers tossed generously in our secret hot peri peri spice mix.',
    price: 89,
    category: 'bites',
    isVeg: true,
    isSpicy: true,
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: '7',
    name: 'Hazelnut Iced Frappe',
    description: 'Rich, bold espresso shots blended with ice, creamy whole milk, and fragrant sweet hazelnut syrup.',
    price: 109,
    category: 'drinks',
    isVeg: true,
    isSpicy: false,
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aishwarya Nair',
    rating: 5,
    text: 'Literally the best Korean Cream Cheese Buns in BTM! Super cheesy, sweet garlic flavor, and extremely affordable. 10/10 recommendation!',
    date: 'Yesterday',
    tag: 'Korean Buns Fan'
  },
  {
    id: 'r2',
    name: 'Rohan Sharma',
    rating: 5,
    text: 'That Peri Peri Vada Pav is absolutely insane! The spice level is perfect and the buns are soft. Great place to hang out with friends after college.',
    date: '3 days ago',
    tag: 'Spicy Lover'
  },
  {
    id: 'r3',
    name: 'Preeti Deshmukh',
    rating: 4,
    text: 'The Blackcurrant Cream drink is so refreshing and creamy! This place has such a colorful vibe, perfectly matching the name Blooming Tales.',
    date: '1 week ago',
    tag: 'Regular Guest'
  }
];

export interface VibeTheme {
  id: string;
  name: string;
  emoji: string;
  bgColor: string;
  accentColor: string;
  cardColor: string;
  textColor: string;
  vibeText: string;
  image: string;
}

export const VIBE_THEMES: VibeTheme[] = [
  {
    id: 'cozy',
    name: 'Cozy Afternoon',
    emoji: '☕',
    bgColor: 'bg-brand-50',
    accentColor: 'text-brand-500 bg-brand-100 hover:bg-brand-200 border-brand-200',
    cardColor: 'bg-white',
    textColor: 'text-gray-800',
    vibeText: 'Perfect for quick street bites, long lazy talks, and quiet book reading.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evening',
    name: 'Evening Chill',
    emoji: '✨',
    bgColor: 'bg-indigo-950 text-indigo-50',
    accentColor: 'text-indigo-300 bg-indigo-900/50 hover:bg-indigo-900 border-indigo-800',
    cardColor: 'bg-indigo-900/20 backdrop-blur-md border border-indigo-800/40',
    textColor: 'text-indigo-100',
    vibeText: 'Fairy lights turn on, chill lofi music plays, and the street outside comes alive.',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'neon',
    name: 'Weekend Buzz',
    emoji: '🎉',
    bgColor: 'bg-rose-950 text-rose-50',
    accentColor: 'text-rose-300 bg-rose-900/50 hover:bg-rose-900 border-rose-800',
    cardColor: 'bg-rose-900/20 backdrop-blur-md border border-rose-800/40',
    textColor: 'text-rose-100',
    vibeText: 'Packed with foodies, high energy, laughing groups, and unlimited food orders.',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&auto=format&fit=crop&q=80'
  }
];
