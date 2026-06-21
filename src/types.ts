export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
  hideDayLabel?: boolean;
}

export interface HotelInfo {
  name: string;
  stars: number;
  description: string;
  image: string;
}

export interface Tour {
  id: string;
  title: string;
  location: string;
  category: string;
  tags: string[]; // e.g., ['Kültür', 'Karadeniz', 'Günübirlik', 'Konaklamalı']
  images: string[];
  durationDays: number;
  durationNights: number;
  departureDate: string;
  capacityLeft: number;
  rating: number;
  reviewsCount: number;
  oldPrice?: number;
  price: number;
  included: string[];
  excluded: string[];
  itinerary: ItineraryItem[];
  hotel: HotelInfo;
  transportType: "Otobüs" | "Uçak" | "Gemi" | "Tren";
  region: string;
  country: string;
  city: string;
  theme: string; // e.g., "Kültür", "Doğa & Macera", "Deniz & Tatil", "Medeniyetler"
}

export interface Destination {
  id: string;
  name: string;
  tourCount: number;
  image: string;
  description: string;
  slug: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  avatar: string;
  comment: string;
  tourName: string;
  verified: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  discountBadge: string;
  description: string;
  bgGradient: string;
  iconName: string;
  durationText: string;
}

export interface FilterState {
  searchQuery: string;
  category: string; // "Tümü"
  tag: string; // For rapid chips filter e.g., 'Kültür', 'Karadeniz'...
  region: string;
  country: string;
  city: string;
  priceMin: number;
  priceMax: number;
  durationDays: number[]; // e.g. [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  transportType: string; // "Tümü", "Otobüs"
  hotelStars: number | null; // e.g. 5
  startDate: string;
  theme: string;
}
