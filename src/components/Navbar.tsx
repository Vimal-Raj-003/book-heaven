import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  MapPin,
  Globe,
  X,
  LayoutDashboard,
  UserCircle2,
  ChevronDown,
  Package,
  LogOut,
  LogIn,
} from 'lucide-react';
import { Book, LanguageMode } from '../types';
import { CATEGORIES } from '../data/initialData';
import { Logo } from './Logo';
import { BookCover } from './BookCover';
import { UI_TEXT } from '../utils/i18n';

interface NavbarProps {
  books: Book[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSelectBook: (book: Book) => void;
  isAdminView: boolean;
  onToggleAdminView: () => void;
  lang: LanguageMode;
  onToggleLang: () => void;
  userPincode: string;
  loggedInUser: { name: string; email: string; phone: string } | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenMyOrders: () => void;
  ordersCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  books,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  cartCount,
  cartTotal,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onSelectBook,
  isAdminView,
  onToggleAdminView,
  lang,
  onToggleLang,
  userPincode,
  loggedInUser,
  onOpenLogin,
  onLogout,
  onOpenMyOrders,
  ordersCount,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [typedPlaceholder, setTypedPlaceholder] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[lang];

  // Smooth Typewriter ("Typist") Placeholder Effect
  useEffect(() => {
    const phrases =
      lang === 'ta'
        ? [
            'தேடுங்கள் "Day Trading Techniques"...',
            'தேடுங்கள் "The Costly Mistakes"...',
            'தேடுங்கள் "14 Candlestick Patterns"...',
            'தேடுங்கள் "Factory Settings"...',
          ]
        : [
            'Search "The Costly Mistakes Nobody Warns You About"...',
            'Search "Day Trading Techniques Without Technicalities"...',
            'Search "14 Candlestick Patterns"...',
            'Search "Factory Settings"...',
            'Search "Trading Smarter, Not Harder"...',
          ];

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        setTypedPlaceholder(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1800);
          return;
        }
        timeoutId = setTimeout(tick, 55);
      } else {
        charIdx--;
        setTypedPlaceholder(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timeoutId = setTimeout(tick, 350);
          return;
        }
        timeoutId = setTimeout(tick, 28);
      }
    };

    timeoutId = setTimeout(tick, 300);
    return () => clearTimeout(timeoutId);
  }, [lang]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setShowAccountMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = searchQuery.trim()
    ? books
        .filter((b) => {
          const q = searchQuery.toLowerCase();
          return (
            b.title.toLowerCase().includes(q) ||
            (b.tamilTitle && b.tamilTitle.toLowerCase().includes(q)) ||
            b.publisher.toLowerCase().includes(q) ||
            b.isbn.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-40 shadow-md no-print">
      {/* Clean Single-Tier Deep Royal Navy Header (No Top Announcement Clutter!) */}
      <div className="bg-[#0F2544] text-white py-3 px-4 sm:px-6 lg:px-10">
        <div className="w-full mx-auto flex flex-wrap items-center justify-between gap-3 lg:gap-6">
          {/* Brand Logo */}
          <button
            onClick={() => {
              if (isAdminView) onToggleAdminView();
              onSelectCategory('All');
              onSearchChange('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left cursor-pointer"
          >
            <Logo variant="dark" size="md" />
          </button>

          {/* Smart Auto-Suggest Search Bar */}
          {!isAdminView && (
            <div
              ref={searchRef}
              className="relative flex-1 min-w-[220px] max-w-4xl order-last lg:order-none w-full lg:w-auto"
            >
              <div className="flex items-center bg-white rounded-xl overflow-hidden shadow-inner ring-2 ring-transparent focus-within:ring-amber-400 transition">
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder={typedPlaceholder || t.searchPlaceholder}
                  className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setShowSuggestions(false)}
                  className="bg-[#1E3A5F] hover:bg-[#152C4B] text-white px-4 py-2 sm:py-2.5 font-bold transition cursor-pointer flex items-center gap-1.5"
                  aria-label="Search books"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Search</span>
                </button>
              </div>

              {/* Instant Search Dropdown */}
              {showSuggestions && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                  {suggestions.length === 0 ? (
                    <div className="p-4 text-sm text-slate-500 text-center">
                      No books found for &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {suggestions.map((book) => (
                        <button
                          key={book.id}
                          onClick={() => {
                            onSelectBook(book);
                            setShowSuggestions(false);
                          }}
                          className="w-full flex items-center gap-3 p-2.5 hover:bg-blue-50/70 transition text-left cursor-pointer"
                        >
                          <BookCover book={book} size="sm" />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm text-slate-900 truncate">
                              {book.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {book.category} • {book.language}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-extrabold text-sm text-[#0F2544]">
                                ₹{book.price}
                              </span>
                              <span className="text-xs text-slate-400 line-through">
                                ₹{book.mrp}
                              </span>
                              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                {Math.round(((book.mrp - book.price) / book.mrp) * 100)}% OFF
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Right Controls: Cart FIRST (No ₹ amount), then User Icon ONLY at far right */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button FIRST */}
            {isAdminView ? (
              <button
                onClick={onToggleAdminView}
                className="bg-white hover:bg-slate-100 text-[#0F2544] px-3.5 py-2 rounded-xl font-extrabold text-xs sm:text-sm cursor-pointer shadow-sm"
              >
                View Live Store
              </button>
            ) : (
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0F2544] px-3.5 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer shadow-sm"
                aria-label="Open Cart"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#0F2544] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline text-sm font-extrabold text-[#0F2544]">Cart</span>
              </button>
            )}

            {/* User / Login Icon ONLY at Far Right */}
            <div ref={accountRef} className="relative">
              <button
                onClick={() => setShowAccountMenu((v) => !v)}
                className="flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full transition cursor-pointer"
                aria-label="Account & Login"
                title={loggedInUser ? loggedInUser.name : 'Account & Login'}
              >
                <UserCircle2 className="w-6 h-6 text-amber-300" />
              </button>

              {showAccountMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                  {/* Top Sign In / Profile Banner */}
                  <div className="p-3.5 bg-slate-50 border-b border-slate-200">
                    {loggedInUser ? (
                      <div>
                        <p className="text-xs text-slate-500">Signed in as</p>
                        <p className="font-extrabold text-sm text-[#0F2544] truncate">
                          {loggedInUser.name}
                        </p>
                        <p className="text-xs text-slate-600 truncate">{loggedInUser.email}</p>
                        <p className="text-[11px] text-slate-400">{loggedInUser.phone}</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-slate-800">New Reader?</p>
                          <p className="text-[11px] text-slate-500">Sign in for fast checkout</p>
                        </div>
                        <button
                          onClick={() => {
                            setShowAccountMenu(false);
                            onOpenLogin();
                          }}
                          className="bg-[#0F2544] hover:bg-[#193A68] text-white text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <LogIn className="w-3.5 h-3.5" /> Login
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Account Menu Items */}
                  <div className="p-1.5 text-xs sm:text-sm">
                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        onToggleLang();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Globe className="w-4 h-4 text-amber-600" />
                        Language
                      </span>
                      <span className="text-xs font-extrabold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md">
                        {lang === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        onOpenWishlist();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="w-4 h-4 text-amber-600" />
                        Saved Books
                      </span>
                      {wishlistCount > 0 && (
                        <span className="text-xs font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        onOpenMyOrders();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Package className="w-4 h-4 text-amber-600" />
                        My Orders
                      </span>
                      {ordersCount > 0 && (
                        <span className="text-xs font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                          {ordersCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        onOpenCart();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <ShoppingCart className="w-4 h-4 text-amber-600" />
                        My Cart
                      </span>
                      {cartCount > 0 && (
                        <span className="text-xs font-bold bg-[#0F2544] text-amber-300 px-2 py-0.5 rounded-full">
                          {cartCount}
                        </span>
                      )}
                    </button>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        onToggleAdminView();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-blue-50 text-[#0F2544] font-bold cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-amber-600" />
                      {isAdminView ? 'Back to Live Store' : 'Owner Admin Panel'}
                    </button>

                    {loggedInUser && (
                      <button
                        onClick={() => {
                          setShowAccountMenu(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-100 text-slate-600 font-semibold cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Quick Navigation Strip */}
      {!isAdminView && (
        <nav className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-10">
          <div className="w-full mx-auto flex items-center gap-2 overflow-x-auto shelf-scroll py-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    const el = document.getElementById('catalog-section');
                    if (el && cat.id !== 'All') {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#0F2544] text-amber-300 shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{lang === 'ta' ? cat.tamil : cat.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
