export type BookFormatType = 'Paperback' | 'Hardcover' | 'E-Book';

export interface BookFormatOption {
  type: BookFormatType;
  price: number;
  mrp: number;
}

export interface Review {
  id: string;
  userName: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Book {
  id: string;
  title: string;
  tamilTitle?: string;
  author: string;
  publisher: string;
  isbn: string;
  amazonUrl?: string;
  category:
    | 'Trading & Finance'
    | 'Mindset & Life'
    | 'Self-Help'
    | 'Tamil Classics'
    | 'Spiritual'
    | 'Biographies';
  language: 'English' | 'Tamil' | 'Bilingual';
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  stock: number;
  pages: number;
  editionYear: number;
  coverGradient: string;
  coverAccent: string;
  coverImage?: string;
  badge?: 'By P. Arulpandi' | 'Deal of the Day' | 'New Release' | 'Bestseller';
  isDealOfDay?: boolean;
  isBestseller?: boolean;
  isAuthorsOwn?: boolean;
  description: string;
  formats: BookFormatOption[];
  samplePages: {
    pageNumber: number;
    chapterTitle: string;
    content: string;
  }[];
  reviews: Review[];
}

export interface CartItem {
  bookId: string;
  format: BookFormatType;
  price: number;
  mrp: number;
  quantity: number;
}

export type OrderStatus = 'New Order' | 'Packing' | 'Shipped' | 'Delivered';

export interface Order {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  paymentMethod: 'UPI (GPay / PhonePe)' | 'Cash on Delivery (COD)' | 'Card';
  paymentStatus: 'Paid' | 'Pending (COD)';
  status: OrderStatus;
  items: {
    bookId: string;
    title: string;
    format: BookFormatType;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode?: string;
}

export interface Banner {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  ctaText: string;
  filterCategory?: string;
  bgGradient: string;
  accentColor: string;
  active: boolean;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrder: number;
  description: string;
  active: boolean;
}

export interface ComboOffer {
  id: string;
  title: string;
  subtitle: string;
  bookIds: string[];
  comboPrice: number;
  originalTotal: number;
  tag: string;
}

export type LanguageMode = 'en' | 'ta';
