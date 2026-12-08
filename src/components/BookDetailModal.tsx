import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  BookOpen,
  ShieldCheck,
  Truck,
  RotateCcw,
  Banknote,
  ShoppingCart,
  Zap,
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Plus,
} from 'lucide-react';
import { Book, BookFormatType, LanguageMode, Review } from '../types';
import { BookCover } from './BookCover';
import { UI_TEXT } from '../utils/i18n';

interface BookDetailModalProps {
  book: Book;
  allBooks: Book[];
  initialOpenSample?: boolean;
  userPincode: string;
  onUpdatePincode: (pin: string) => void;
  onClose: () => void;
  onAddToCart: (book: Book, format: BookFormatType, price: number, mrp: number) => void;
  onBuyNow: (book: Book, format: BookFormatType, price: number, mrp: number) => void;
  onAddReview: (bookId: string, review: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  onSelectBook: (book: Book) => void;
  lang: LanguageMode;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  allBooks,
  initialOpenSample = false,
  userPincode,
  onUpdatePincode,
  onClose,
  onAddToCart,
  onBuyNow,
  onAddReview,
  onSelectBook,
  lang,
}) => {
  const [selectedFormat, setSelectedFormat] = useState(book.formats[0]);
  const [showSampleReader, setShowSampleReader] = useState(initialOpenSample);
  const [samplePageIdx, setSamplePageIdx] = useState(0);

  // Sync format & reader state whenever the user switches to a different book
  useEffect(() => {
    setSelectedFormat(book.formats[0]);
    setShowSampleReader(initialOpenSample);
    setSamplePageIdx(0);
  }, [book.id, initialOpenSample, book.formats]);
  const [pincodeInput, setPincodeInput] = useState(userPincode);
  const [deliveryInfo, setDeliveryInfo] = useState<string | null>(
    `Delivery to ${userPincode}: Expected in 2–3 days • COD Available`
  );
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const t = UI_TEXT[lang];
  const discount = Math.round(((selectedFormat.mrp - selectedFormat.price) / selectedFormat.mrp) * 100);

  const frequentlyBought = allBooks
    .filter((b) => b.id !== book.id && (b.category === book.category || b.isBestseller))
    .slice(0, 2);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincodeInput.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setDeliveryInfo('Please enter a valid 6-digit Indian Pincode.');
      return;
    }
    onUpdatePincode(cleaned);
    const isTamilNadu = cleaned.startsWith('6');
    setDeliveryInfo(
      isTamilNadu
        ? `Express Delivery to ${cleaned}: Expected in 1–2 business days • Cash on Delivery Available`
        : `Standard Delivery to ${cleaned}: Expected in 3–4 business days • Cash on Delivery Available`
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    onAddReview(book.id, {
      userName: reviewName.trim(),
      city: reviewCity.trim() || 'India',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewName('');
    setReviewCity('');
    setReviewComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 truncate">
            <span>{book.category}</span>
            <span>›</span>
            <span className="text-slate-900 font-bold truncate">{book.title}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SAMPLE PAGE READER ("LOOK INSIDE") */}
        {showSampleReader ? (
        <div className="p-5 sm:p-8 bg-slate-50 min-h-[460px] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                    Look Inside Preview • Book Heaven
                  </span>
                  <h3 className="font-serif-brand text-xl font-bold text-slate-900">{book.title}</h3>
                </div>
                <button
                  onClick={() => setShowSampleReader(false)}
                  className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                >
                  ← Back to Book Details
                </button>
              </div>

              {book.samplePages.length > 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 shadow-inner p-5 sm:p-10 max-w-3xl mx-auto">
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                    Page {book.samplePages[samplePageIdx].pageNumber} of {book.samplePages.length}
                  </p>
                  <h4 className="font-serif-brand text-xl font-bold text-slate-900 mb-4">
                    {book.samplePages[samplePageIdx].chapterTitle}
                  </h4>
                  <p className="text-slate-800 text-base sm:text-lg leading-8 whitespace-pre-line font-serif">
                    {book.samplePages[samplePageIdx].content}
                  </p>
                </div>
              ) : (
                <p className="text-center text-slate-500 py-10">
                  Sample preview pages will be added soon for this edition.
                </p>
              )}
            </div>

            {book.samplePages.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  disabled={samplePageIdx === 0}
                  onClick={() => setSamplePageIdx((p) => Math.max(0, p - 1))}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-slate-300 disabled:opacity-40 text-sm font-bold cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous Page
                </button>
                <span className="text-xs font-bold text-slate-600">
                  {samplePageIdx + 1} / {book.samplePages.length}
                </span>
                <button
                  disabled={samplePageIdx === book.samplePages.length - 1}
                  onClick={() =>
                    setSamplePageIdx((p) => Math.min(book.samplePages.length - 1, p + 1))
                  }
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-slate-300 disabled:opacity-40 text-sm font-bold cursor-pointer"
                >
                  Next Page <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-5 sm:p-8 space-y-8">
            {/* MAIN 2-COLUMN PRODUCT DETAILS */}
            <div className="grid md:grid-cols-12 gap-7">
              {/* Left Cover Column */}
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 w-full flex flex-col items-center">
                  <BookCover book={book} size="lg" />
                  <button
                    onClick={() => {
                      setSamplePageIdx(0);
                      setShowSampleReader(true);
                    }}
                    className="mt-5 w-full bg-[#0F2544] hover:bg-[#193866] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow"
                  >
                    <BookOpen className="w-4 h-4" />
                    {t.lookInside}
                  </button>
                </div>

                {/* Book Specifications Mini Card */}
                <div className="mt-4 w-full bg-slate-50 rounded-xl p-3.5 border border-slate-200 grid grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <p className="text-slate-400">Publisher</p>
                    <p className="font-bold text-slate-800">{book.publisher}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Language</p>
                    <p className="font-bold text-slate-800">{book.language}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Pages</p>
                    <p className="font-bold text-slate-800">{book.pages} pages</p>
                  </div>
                  <div>
                    <p className="text-slate-400">ISBN-13</p>
                    <p className="font-bold text-slate-800">{book.isbn}</p>
                  </div>
                </div>
              </div>

              {/* Right Buying & Info Column */}
              <div className="md:col-span-8 space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
                      {book.category}
                    </span>
                    <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                      {book.editionYear} Latest Edition
                    </span>
                  </div>
                  <h2 className="font-serif-brand text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {book.title}
                  </h2>
                  {book.tamilTitle && (
                    <p className="text-base font-semibold text-slate-600 mt-1">{book.tamilTitle}</p>
                  )}
                  <p className="text-sm text-slate-600 mt-1">
                    by <strong className="text-slate-900">{book.author}</strong> (Author)
                  </p>

                  {/* Rating Strip */}
                  <div className="flex items-center gap-2 mt-2.5">
                    <span className="inline-flex items-center gap-1 bg-emerald-700 text-white text-xs font-bold px-2 py-0.5 rounded">
                      {book.rating.toFixed(1)} <Star className="w-3 h-3 fill-white" />
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {book.reviewCount.toLocaleString()} verified ratings
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-bold text-emerald-700">
                      {book.stock > 0 ? `In Stock (${book.stock} copies)` : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Price Block */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="text-3xl font-extrabold text-slate-900">
                      ₹{selectedFormat.price}
                    </span>
                    <span className="text-base text-slate-400 line-through">
                      MRP ₹{selectedFormat.mrp}
                    </span>
                    <span className="text-sm font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      Save {discount}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Inclusive of all taxes • Genuine publisher print</p>
                </div>

                {/* Format Selector Tabs (Amazon style) */}
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                    Select Format / Binding
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {book.formats.map((fmt) => {
                      const active = fmt.type === selectedFormat.type;
                      return (
                        <button
                          key={fmt.type}
                          onClick={() => setSelectedFormat(fmt)}
                          className={`px-4 py-2.5 rounded-xl border-2 text-left transition cursor-pointer min-w-[115px] ${
                            active
                              ? 'border-indigo-600 bg-indigo-50/70 shadow-xs'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <p className="text-xs font-bold text-slate-900">{fmt.type}</p>
                          <p className="text-sm font-extrabold text-indigo-700">₹{fmt.price}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pincode Delivery Estimator */}
                <div className="bg-indigo-50/60 border border-indigo-200/70 rounded-xl p-3.5">
                  <form onSubmit={handleCheckPincode} className="flex flex-wrap items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-700 shrink-0" />
                    <span className="text-xs font-bold text-slate-900">{t.checkDelivery}:</span>
                    <input
                      type="text"
                      value={pincodeInput}
                      onChange={(e) => setPincodeInput(e.target.value)}
                      placeholder="Enter 6-digit Pincode"
                      maxLength={6}
                      className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold w-36 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="bg-indigo-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer hover:bg-indigo-700"
                    >
                      Check
                    </button>
                  </form>
                  {deliveryInfo && (
                    <p className="text-xs font-semibold text-emerald-800 mt-2 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 shrink-0" />
                      {deliveryInfo}
                    </p>
                  )}
                </div>

                {/* Primary Buying Buttons — Harmonious Royal Indigo + Midnight Slate */}
                <div className="flex flex-wrap gap-3">
                  <button
                    disabled={book.stock === 0}
                    onClick={() =>
                      onAddToCart(book, selectedFormat.type, selectedFormat.price, selectedFormat.mrp)
                    }
                    className="flex-1 min-w-[140px] bg-[#0F2544] hover:bg-[#193A68] disabled:bg-slate-200 text-white font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {t.addToCart}
                  </button>
                  <button
                    disabled={book.stock === 0}
                    onClick={() =>
                      onBuyNow(book, selectedFormat.type, selectedFormat.price, selectedFormat.mrp)
                    }
                    className="flex-1 min-w-[140px] bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow"
                  >
                    <Zap className="w-5 h-5" />
                    {t.buyNow}
                  </button>
                  <a
                    href={`https://wa.me/919840012345?text=${encodeURIComponent(
                      `Hello ArulPandi BookHaven! I want to order "${book.title}" (${selectedFormat.type} - ₹${selectedFormat.price}).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
                    title="Order directly on WhatsApp"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </a>
                </div>

                {/* Trust Badges Row */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                  <div className="p-2 rounded-lg bg-slate-50">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto" />
                    <p className="text-[11px] font-bold text-slate-700 mt-1">{t.originalGuarantee}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50">
                    <Banknote className="w-5 h-5 text-indigo-600 mx-auto" />
                    <p className="text-[11px] font-bold text-slate-700 mt-1">{t.codAvailable}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50">
                    <RotateCcw className="w-5 h-5 text-blue-600 mx-auto" />
                    <p className="text-[11px] font-bold text-slate-700 mt-1">{t.easyReturns}</p>
                  </div>
                </div>

                {/* About the Book */}
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F2544] mb-1.5">About this Book</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{book.description}</p>
                </div>
              </div>
            </div>

            {/* FREQUENTLY BOUGHT TOGETHER */}
            {frequentlyBought.length > 0 && (
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
                <h3 className="text-base font-extrabold text-[#0F2544] mb-4">
                  Frequently Bought Together
                </h3>
                <div className="flex flex-wrap items-center gap-4">
                  {[book, ...frequentlyBought].map((item, idx) => (
                    <React.Fragment key={item.id}>
                      {idx > 0 && <Plus className="w-5 h-5 text-slate-400" />}
                      <div
                        onClick={() => item.id !== book.id && onSelectBook(item)}
                        className="flex items-center gap-2.5 bg-white p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:border-amber-400 max-w-[210px]"
                      >
                        <BookCover book={item} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 line-clamp-2">{item.title}</p>
                          <p className="text-xs font-extrabold text-[#0F2544] mt-1">₹{item.price}</p>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                  <button
                    onClick={() => {
                      [book, ...frequentlyBought].forEach((b) =>
                        onAddToCart(b, b.formats[0].type, b.formats[0].price, b.formats[0].mrp)
                      );
                    }}
                    className="ml-auto bg-[#0F2544] hover:bg-[#193A68] text-amber-300 font-bold text-xs px-4 py-3 rounded-xl cursor-pointer shadow"
                  >
                    Add All {frequentlyBought.length + 1} to Cart (₹
                    {[book, ...frequentlyBought].reduce((s, b) => s + b.price, 0)})
                  </button>
                </div>
              </div>
            )}

            {/* CUSTOMER REVIEWS + WRITE A REVIEW */}
            <div className="grid md:grid-cols-12 gap-6 pt-4 border-t border-slate-200">
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-base font-extrabold text-[#0F2544]">
                  Reader Reviews ({book.reviews.length})
                </h3>
                {book.reviews.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Be the first to review this book!
                  </p>
                ) : (
                  book.reviews.map((rev) => (
                    <div key={rev.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-0.5 bg-emerald-700 text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
                            {rev.rating} <Star className="w-2.5 h-2.5 fill-white" />
                          </span>
                          <span className="font-bold text-sm text-slate-900">{rev.userName}</span>
                          <span className="text-xs text-slate-400">• {rev.city}</span>
                        </div>
                        {rev.verified && (
                          <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified Buyer
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-700 mt-2">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="md:col-span-5 bg-slate-50 rounded-xl p-4 border border-slate-200 h-fit">
                <h4 className="text-sm font-extrabold text-[#0F2544] mb-3">Write a Review</h4>
                <form onSubmit={handleReviewSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={reviewCity}
                      onChange={(e) => setReviewCity(e.target.value)}
                      placeholder="City (e.g. Chennai)"
                      className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-bold"
                    >
                      <option value={5}>5 ★</option>
                      <option value={4}>4 ★</option>
                      <option value={3}>3 ★</option>
                      <option value={2}>2 ★</option>
                      <option value={1}>1 ★</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your thoughts on print quality & content..."
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-lg cursor-pointer"
                  >
                    Submit Review
                  </button>
                  {reviewSubmitted && (
                    <p className="text-xs font-bold text-emerald-700 text-center">
                      Thank you! Your review has been added.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
