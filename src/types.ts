export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'all' | 'vada-pav' | 'buns' | 'drinks' | 'bites';
  isVeg: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  tag?: string;
}

export interface Reservation {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}
