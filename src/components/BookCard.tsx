import React from 'react';
import { Heart, Star, ShoppingCart, BookOpen } from 'lucide-react';
import { Book, LanguageMode } from '../types';
import { BookCover } from './BookCover';
import { UI_TEXT } from '../utils/i18n';

interface BookCardProps {
  book: Book;
  isWishlisted: boolean;
  onToggleWishlist: (bookId: string) => void;
  onOpenDetail: (book: Book, openSample?: boolean) => void;
  onQuickAdd: (book: Book) => void;
  lang: LanguageMode;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
  lang,
}) => {
  const discount = Math.round(((book.mrp - book.price) / book.mrp) * 100);
  const t = UI_TEXT[lang];

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden relative">
      {/* Top Badge — Classic Navy / Gold / Violet */}
      {book.badge && (
        <span
          className={`absolute top-2 left-2 z-20 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm ${
            book.badge === 'Deal of the Day'
              ? 'bg-violet-700 text-white'
              : book.badge === 'New Release'
              ? 'bg-emerald-600 text-white'
              : 'bg-[#0F2544] text-amber-300'
          }`}
        >
          {book.badge}
        </span>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(book.id);
        }}
        className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-white/95 hover:bg-white shadow-sm border border-slate-100 cursor-pointer transition"
        aria-label="Toggle Wishlist"
      >
        <Heart
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
            isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-500'
          }`}
        />
      </button>

      {/* Book Cover Showcase with Smooth Hover Lift */}
      <div
        onClick={() => onOpenDetail(book)}
        className="bg-gradient-to-b from-slate-50 to-blue-50/40 pt-8 sm:pt-9 pb-4 sm:pb-5 px-3 sm:px-4 flex justify-center items-center cursor-pointer relative"
      >
        <div className="transform group-hover:-translate-y-1.5 transition-transform duration-200">
          <BookCover book={book} size="md" />
        </div>

        {/* Look Inside Pill */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(book, true);
          }}
          className="hidden sm:flex absolute bottom-2 right-2 bg-white/95 hover:bg-[#0F2544] hover:text-white text-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow border border-slate-200 items-center gap-1 transition cursor-pointer"
          title="Read sample pages"
        >
          <BookOpen className="w-3 h-3" />
          Look Inside
        </button>
      </div>

      {/* Book Details */}
      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col">
        <div className="flex items-center gap-1 sm:gap-1.5 mb-1 flex-wrap">
          <span className="inline-flex items-center gap-0.5 bg-emerald-600 text-white text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded">
            {book.rating.toFixed(1)}
            <Star className="w-2.5 h-2.5 fill-white" />
          </span>
          <span className="text-[10px] sm:text-xs text-slate-500">
            ({book.reviewCount.toLocaleString()})
          </span>
          <span className="ml-auto text-[9px] sm:text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
            {book.category}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetail(book)}
          className="font-bold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 hover:text-blue-700 cursor-pointer"
        >
          {book.title}
        </h3>
        {book.tamilTitle && (
          <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1 mt-0.5">
            {book.tamilTitle}
          </p>
        )}

        {/* Price Row */}
        <div className="mt-auto pt-2.5 sm:pt-3">
          <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-extrabold text-[#0F2544]">₹{book.price}</span>
            <span className="text-[11px] sm:text-xs text-slate-400 line-through">₹{book.mrp}</span>
            <span className="text-[11px] sm:text-xs font-extrabold text-emerald-600">
              {discount}% off
            </span>
          </div>

          {book.stock <= 5 && book.stock > 0 && (
            <p className="text-[10px] sm:text-[11px] font-bold text-blue-700 mt-0.5">
              Only {book.stock} left in stock!
            </p>
          )}
          {book.stock === 0 && (
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 mt-0.5">Out of Stock</p>
          )}

          {/* Action Button — Classic Deep Navy (Zero Yellow!) */}
          <div className="mt-2 sm:mt-2.5">
            <button
              disabled={book.stock === 0}
              onClick={() => onQuickAdd(book)}
              className="w-full bg-[#0F2544] hover:bg-[#193A68] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-[11px] sm:text-xs py-2.5 px-2.5 sm:px-3 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
              <span>{t.addToCart}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
