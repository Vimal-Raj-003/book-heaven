import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Clock,
  MessageCircle,
  BadgePercent,
  Package,
  SlidersHorizontal,
  Award,
  BookOpenCheck,
} from 'lucide-react';
import { Banner, Book, ComboOffer, LanguageMode } from '../types';
import { COMBO_OFFERS } from '../data/initialData';
import { BookCard } from './BookCard';
import { BookCover } from './BookCover';
import { UI_TEXT } from '../utils/i18n';

interface StorefrontProps {
  books: Book[];
  banners: Banner[];
  searchQuery: string;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  wishlist: string[];
  onToggleWishlist: (bookId: string) => void;
  onOpenDetail: (book: Book, openSample?: boolean) => void;
  onQuickAdd: (book: Book) => void;
  onAddCombo: (combo: ComboOffer) => void;
  lang: LanguageMode;
}

export const Storefront: React.FC<StorefrontProps> = ({
  books,
  banners,
  searchQuery,
  selectedCategory,
  onSelectCategory,
  wishlist,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
  onAddCombo,
  lang,
}) => {
  const activeBanners = banners.filter((b) => b.active);
  const [slideIndex, setSlideIndex] = useState(0);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [openDropdown, setOpenDropdown] = useState<'price' | 'sort' | null>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 19 });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', closeOnOutside);
    return () => document.removeEventListener('mousedown', closeOnOutside);
  }, []);

  const priceOptions = [
    { value: 2000, label: 'Any Price' },
    { value: 250, label: 'Under ₹250' },
    { value: 300, label: 'Under ₹300' },
    { value: 500, label: 'Under ₹500' },
  ];

  const sortOptions = [
    { value: 'featured', label: 'Sort: Bestsellers' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'discount', label: 'Biggest Discount' },
  ];

  const t = UI_TEXT[lang];

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % activeBanners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 5, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentBanner = activeBanners[slideIndex % Math.max(activeBanners.length, 1)];
  const dealsBooks = books.filter((b) => b.isDealOfDay || b.badge === 'Deal of the Day');

  const filteredBooks = books
    .filter((b) => {
      if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
      if (b.price > maxPrice) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          b.title.toLowerCase().includes(q) ||
          (b.tamilTitle && b.tamilTitle.toLowerCase().includes(q)) ||
          b.publisher.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') {
        const da = (a.mrp - a.price) / a.mrp;
        const db = (b.mrp - b.price) / b.mrp;
        return db - da;
      }
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <main className="w-full mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-6 space-y-6 sm:space-y-8 pb-16">
      {/* 1. HERO CAROUSEL BANNER — Classic Deep Royal Navy + Sapphire Blue CTA */}
      {currentBanner && !searchQuery && selectedCategory === 'All' && (
        <section
          className={`relative rounded-2xl overflow-hidden bg-gradient-to-r ${currentBanner.bgGradient} text-white shadow-xl border border-blue-400/20`}
        >
          <div className="px-5 sm:px-10 lg:px-12 py-8 sm:py-12 lg:py-14 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3 sm:space-y-4">
              <span
                className="inline-block text-[10px] sm:text-[11px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30"
                style={{ color: currentBanner.accentColor }}
              >
                {currentBanner.tag}
              </span>
              <h1 className="font-serif-brand text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {currentBanner.title}
              </h1>
              <p className="text-xs sm:text-sm lg:text-base text-blue-100/90 max-w-xl leading-relaxed">
                {currentBanner.subtitle}
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <button
                  onClick={() => {
                    if (currentBanner.filterCategory) {
                      onSelectCategory(currentBanner.filterCategory);
                    }
                    document
                      .getElementById('catalog-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-slate-100 text-[#0F2544] font-extrabold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm shadow-lg transition cursor-pointer"
                >
                  {currentBanner.ctaText} →
                </button>
                <a
                  href="https://wa.me/919840012345?text=Hello%20Book%20Heaven!%20I%20would%20like%20to%20order%20a%20book."
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  {t.whatsappOrder}
                </a>
              </div>
            </div>

            {/* Right Featured Real Books */}
            <div className="md:col-span-5 hidden md:flex items-center justify-center gap-3 lg:gap-4">
              {books.slice(0, 3).map((bk, idx) => (
                <div
                  key={bk.id}
                  onClick={() => onOpenDetail(bk)}
                  className={`cursor-pointer transform transition duration-300 hover:scale-105 ${
                    idx === 1 ? '-translate-y-4 scale-105 z-10' : 'opacity-95'
                  }`}
                >
                  <BookCover book={bk} size="md" />
                </div>
              ))}
            </div>
          </div>

          {activeBanners.length > 1 && (
            <>
              <button
                onClick={() =>
                  setSlideIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)
                }
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/55 text-white p-2 rounded-full cursor-pointer transition"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSlideIndex((prev) => (prev + 1) % activeBanners.length)}
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/55 text-white p-2 rounded-full cursor-pointer transition"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {activeBanners.map((b, i) => (
                  <button
                    key={b.id}
                    onClick={() => setSlideIndex(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === slideIndex ? 'w-7 bg-amber-400' : 'w-2 bg-white/35'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* 2. TRUST ASSURANCE STRIP — Rich Realistic 3D-Styled Illustrated Icons */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: 100% Original Books */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
          <svg className="w-12 h-12 shrink-0 drop-shadow-sm" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="sealBg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#0F2544" />
              </linearGradient>
              <linearGradient id="sealRim" x1="12" y1="8" x2="52" y2="52" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE68A" />
                <stop offset="1" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <path d="M22 44L17 59L26 54L30 59L33 46" fill="#1D4ED8" />
            <path d="M42 44L47 59L38 54L34 59L31 46" fill="#1E40AF" />
            <circle cx="32" cy="28" r="21" fill="url(#sealRim)" />
            <circle cx="32" cy="28" r="17.5" fill="url(#sealBg)" />
            <circle cx="32" cy="28" r="14.5" stroke="#93C5FD" strokeWidth="1" strokeDasharray="2 2" />
            <path d="M24.5 28.5L29.5 33.5L40 22.5" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="min-w-0">
            <p className="font-extrabold text-slate-900 text-sm truncate">{t.originalGuarantee}</p>
            <p className="text-xs text-slate-500 truncate">Direct author-verified editions</p>
          </div>
        </div>

        {/* Card 2: Cash on Delivery & UPI */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
          <svg className="w-12 h-12 shrink-0 drop-shadow-sm" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="cashGrad" x1="8" y1="14" x2="56" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#10B981" />
                <stop offset="1" stopColor="#047857" />
              </linearGradient>
              <linearGradient id="coinGrad" x1="36" y1="30" x2="58" y2="54" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE68A" />
                <stop offset="1" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <rect x="6" y="18" width="44" height="28" rx="6" fill="#065F46" />
            <rect x="8" y="14" width="44" height="28" rx="6" fill="url(#cashGrad)" stroke="#A7F3D0" strokeWidth="1.5" />
            <rect x="13" y="19" width="34" height="18" rx="3" stroke="#D1FAE5" strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx="30" cy="28" r="7" fill="#065F46" fillOpacity="0.45" />
            <text x="30" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">₹</text>
            <circle cx="47" cy="43" r="11" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="2" />
            <text x="47" y="47.5" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="900">₹</text>
          </svg>
          <div className="min-w-0">
            <p className="font-extrabold text-slate-900 text-sm truncate">{t.codAvailable}</p>
            <p className="text-xs text-slate-500 truncate">Plus GPay, PhonePe &amp; UPI</p>
          </div>
        </div>

        {/* Card 3: Fast India-Wide Shipping */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
          <svg className="w-12 h-12 shrink-0 drop-shadow-sm" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="truckBody" x1="8" y1="16" x2="42" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#4C1D95" />
              </linearGradient>
              <linearGradient id="truckCab" x1="40" y1="24" x2="58" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F59E0B" />
                <stop offset="1" stopColor="#D97706" />
              </linearGradient>
            </defs>
            <path d="M4 24H12M2 31H10M5 38H11" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="12" y="16" width="29" height="28" rx="5" fill="url(#truckBody)" />
            <path d="M41 24H51L57 32V44H41V24Z" fill="url(#truckCab)" />
            <path d="M44 27H50L54 32H44V27Z" fill="#FEF3C7" />
            <rect x="18" y="22" width="16" height="12" rx="2" fill="#EDE9FE" fillOpacity="0.25" />
            <circle cx="22" cy="46" r="6" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="22" cy="46" r="2" fill="#94A3B8" />
            <circle cx="48" cy="46" r="6" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="48" cy="46" r="2" fill="#94A3B8" />
          </svg>
          <div className="min-w-0">
            <p className="font-extrabold text-slate-900 text-sm truncate">Fast India-Wide Shipping</p>
            <p className="text-xs text-slate-500 truncate">Free delivery above ₹499</p>
          </div>
        </div>

        {/* Card 4: Direct Reader Support */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center gap-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
          <svg className="w-12 h-12 shrink-0 drop-shadow-sm" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="waGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22C55E" />
                <stop offset="1" stopColor="#15803D" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="30" r="22" fill="url(#waGrad)" />
            <path d="M16 46L12 56L23 51" fill="#15803D" />
            <path
              d="M24 22C24 20.8 25.2 20 26.4 20.4L29 21.4C29.9 21.8 30.3 22.8 30 23.7L29.1 26.1C30.4 28.5 32.5 30.6 34.9 31.9L37.3 31C38.2 30.7 39.2 31.1 39.6 32L40.6 34.6C41 35.8 40.2 37 39 37C30.7 37 24 30.3 24 22Z"
              fill="#FFFFFF"
            />
            <circle cx="46" cy="18" r="6" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
          <div className="min-w-0">
            <p className="font-extrabold text-slate-900 text-sm truncate">Direct Reader Support</p>
            <p className="text-xs text-slate-500 truncate">Call or WhatsApp our team</p>
          </div>
        </div>
      </section>

      {/* 3. FULL BOOK COLLECTION (Exclusively Author's Books) */}
      <section id="catalog-section" className="scroll-mt-28 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F2544] flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-amber-500" />
              {selectedCategory === 'All' ? t.allBooks : selectedCategory}
              <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                {filteredBooks.length} books
              </span>
            </h2>
            {searchQuery && (
              <p className="text-xs text-slate-500 mt-0.5">
                Showing results for &ldquo;<strong>{searchQuery}</strong>&rdquo;
              </p>
            )}
          </div>

          <div ref={dropdownRef} className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {/* Custom Attractive Rounded Price Dropdown */}
            <div className="relative flex-1 sm:flex-none">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                className="w-full sm:w-auto flex items-center justify-between gap-2.5 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#0F2544]/40 rounded-xl px-3.5 py-2 font-semibold text-slate-800 transition cursor-pointer shadow-2xs"
              >
                <span>{priceOptions.find((o) => o.value === maxPrice)?.label}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                    openDropdown === 'price' ? 'rotate-180 text-[#0F2544]' : ''
                  }`}
                />
              </button>

              {openDropdown === 'price' && (
                <div className="absolute right-0 sm:left-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-200 p-1.5 z-40">
                  {priceOptions.map((opt) => {
                    const active = opt.value === maxPrice;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setMaxPrice(opt.value);
                          setOpenDropdown(null);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-[#0F2544] text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-amber-300" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Custom Attractive Rounded Sort Dropdown */}
            <div className="relative flex-1 sm:flex-none">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'sort' ? null : 'sort')}
                className="w-full sm:w-auto flex items-center justify-between gap-2.5 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#0F2544]/40 rounded-xl px-3.5 py-2 font-semibold text-slate-800 transition cursor-pointer shadow-2xs"
              >
                <span>{sortOptions.find((o) => o.value === sortBy)?.label}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                    openDropdown === 'sort' ? 'rotate-180 text-[#0F2544]' : ''
                  }`}
                />
              </button>

              {openDropdown === 'sort' && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 p-1.5 z-40">
                  {sortOptions.map((opt) => {
                    const active = opt.value === sortBy;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.value);
                          setOpenDropdown(null);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-[#0F2544] text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-amber-300" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {(selectedCategory !== 'All' || maxPrice !== 2000) && (
              <button
                onClick={() => {
                  onSelectCategory('All');
                  setMaxPrice(2000);
                }}
                className="text-xs font-bold text-[#0F2544] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-lg font-bold text-slate-700">No books match your filters.</p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setMaxPrice(2000);
              }}
              className="mt-4 bg-blue-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Show All Books
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isWishlisted={wishlist.includes(book.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenDetail={onOpenDetail}
                onQuickAdd={onQuickAdd}
                lang={lang}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. DEALS OF THE DAY — Royal Violet Theme + BadgePercent Icon */}
      {!searchQuery && selectedCategory === 'All' && dealsBooks.length > 0 && (
        <section className="bg-gradient-to-b from-violet-50/75 to-white rounded-2xl border border-violet-200/80 p-4 sm:p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5 pb-3 border-b border-violet-100">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#0F2544] flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-violet-700 text-white">
                  <BadgePercent className="w-5 h-5" />
                </span>
                {t.dealsOfDay}
              </h2>
              <div className="inline-flex items-center gap-1.5 bg-violet-700 text-white px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold shadow-xs">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  Ends in {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
            {dealsBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isWishlisted={wishlist.includes(book.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenDetail={onOpenDetail}
                onQuickAdd={onQuickAdd}
                lang={lang}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. VALUE COMBO & BOX OFFERS — Deep Navy + Royal Blue CTA */}
      {!searchQuery && selectedCategory === 'All' && (
        <section className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#0F2544] flex items-center gap-2">
              <Package className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
              {t.comboOffers}
            </h2>
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
              Save extra when buying curated sets
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {COMBO_OFFERS.map((combo) => {
              const comboBooks = combo.bookIds
                .map((id) => books.find((b) => b.id === id))
                .filter(Boolean) as Book[];
              return (
                <div
                  key={combo.id}
                  className="group bg-gradient-to-br from-[#0F2544] via-[#15315A] to-[#0B192C] text-white rounded-3xl p-6 sm:p-7 min-h-[340px] flex flex-col justify-between shadow-lg border border-amber-400/20 hover:border-amber-300/60 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div>
                    <span className="inline-block bg-amber-400 text-[#0F2544] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      {combo.tag}
                    </span>
                    <h3 className="font-serif-brand text-xl sm:text-2xl font-bold mt-3 leading-snug">
                      {combo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100/85 mt-1.5 leading-relaxed">
                      {combo.subtitle}
                    </p>
                    <div className="flex items-center gap-3 mt-5 overflow-x-auto pb-1">
                      {comboBooks.slice(0, 3).map((cb) => (
                        <div
                          key={cb.id}
                          onClick={() => onOpenDetail(cb)}
                          className="cursor-pointer transform group-hover:scale-105 transition-transform duration-300"
                        >
                          <BookCover book={cb} size="sm" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-blue-200/75 line-through">₹{combo.originalTotal}</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                        ₹{combo.comboPrice}
                      </p>
                    </div>
                    <button
                      onClick={() => onAddCombo(combo)}
                      className="bg-white hover:bg-slate-100 text-[#0F2544] font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl transition cursor-pointer shadow"
                    >
                      Add Combo to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. ABOUT THE AUTHOR SPOTLIGHT (Wider Prominent Portrait with Smooth Hover Effect!) */}
      {!searchQuery && selectedCategory === 'All' && (
        <section className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          <div className="group overflow-hidden rounded-2xl border-2 border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 w-full sm:w-64 md:w-72 h-64 sm:h-60 shrink-0 cursor-pointer">
            <img
              src="/arulpandi.jpg"
              alt="Author P. Arulpandi"
              className="w-full h-full object-cover object-top transform transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="text-center md:text-left space-y-2.5 flex-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5 text-amber-700" /> About the Author
            </span>
            <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#0F2544]">
              P. Arulpandi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              A retired public sector bank executive turned financial educator and author. Drawing
              from decades of real-world banking and market experience, he writes practical,
              jargon-free books on stock market trading, personal finance protection, and mindset
              clarity.
            </p>
            <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F2544] bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                <BookOpenCheck className="w-3.5 h-3.5 text-amber-600" /> {books.length} Published
                Titles
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Floating WhatsApp Support Button */}
      <a
        href="https://wa.me/919840012345?text=Hello%20Book%20Heaven!%20I%20need%20help%20ordering%20a%20book."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 sm:px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold text-xs sm:text-sm transition transform hover:scale-105 no-print"
        title="Order or Ask on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">{t.whatsappOrder}</span>
      </a>
    </main>
  );
};
