import React, { useState } from 'react';
import {
  IndianRupee,
  ShoppingBag,
  BookOpen,
  AlertTriangle,
  Plus,
  Edit3,
  Trash2,
  Printer,
  CheckCircle2,
  Package,
  Truck,
  Tag,
  Image as ImageIcon,
  MessageCircle,
  X,
  Upload,
} from 'lucide-react';
import { Banner, Book, Coupon, Order, OrderStatus } from '../types';
import { BookCover } from './BookCover';
import { Logo } from './Logo';

interface AdminDashboardProps {
  books: Book[];
  orders: Order[];
  banners: Banner[];
  coupons: Coupon[];
  onAddBook: (book: Book) => void;
  onUpdateBook: (book: Book) => void;
  onDeleteBook: (bookId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onToggleBanner: (bannerId: string) => void;
  onAddBanner: (banner: Banner) => void;
  onAddCoupon: (coupon: Coupon) => void;
  onToggleCoupon: (code: string) => void;
}

const ORDER_STEPS: OrderStatus[] = ['New Order', 'Packing', 'Shipped', 'Delivered'];

const COVER_GRADIENTS = [
  { label: 'Royal Navy', value: 'from-blue-950 via-indigo-900 to-slate-900', accent: '#60A5FA' },
  { label: 'Classic Maroon', value: 'from-amber-900 via-red-900 to-stone-950', accent: '#F59E0B' },
  { label: 'Emerald Heritage', value: 'from-emerald-950 via-teal-900 to-emerald-950', accent: '#34D399' },
  { label: 'Saffron Gold', value: 'from-orange-950 via-amber-900 to-red-950', accent: '#FB923C' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  books,
  orders,
  banners,
  coupons,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onUpdateOrderStatus,
  onToggleBanner,
  onAddBanner,
  onAddCoupon,
  onToggleCoupon,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'books' | 'orders' | 'offers'>('overview');
  const [bookSearch, setBookSearch] = useState('');
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  // Add/Edit Book Form Fields
  const [title, setTitle] = useState('');
  const [tamilTitle, setTamilTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publisher, setPublisher] = useState('');
  const [isbn, setIsbn] = useState('');
  const [category, setCategory] = useState<Book['category']>('Trading & Finance');
  const [language, setLanguage] = useState<Book['language']>('English');
  const [price, setPrice] = useState('299');
  const [mrp, setMrp] = useState('450');
  const [stock, setStock] = useState('15');
  const [pages, setPages] = useState('220');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState<string>('');
  const [badge, setBadge] = useState<Book['badge'] | ''>('By P. Arulpandi');

  // New Coupon state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPercent, setNewCouponPercent] = useState('15');
  const [newCouponMin, setNewCouponMin] = useState('499');

  // New Banner state
  const [newBannerTitle, setNewBannerTitle] = useState('');
  const [newBannerSub, setNewBannerSub] = useState('');
  const [newBannerTag, setNewBannerTag] = useState('SPECIAL OFFER');

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status !== 'Delivered');
  const lowStockBooks = books.filter((b) => b.stock <= 5);

  const openNewBookForm = () => {
    setEditingBook(null);
    setTitle('');
    setTamilTitle('');
    setAuthor('P. Arulpandi');
    setPublisher('Book Heaven Editions');
    setIsbn(`978-93-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(100 + Math.random() * 900)}-0`);
    setCategory('Trading & Finance');
    setLanguage('English');
    setPrice('299');
    setMrp('450');
    setStock('15');
    setPages('220');
    setDescription('');
    setCoverImage('');
    setBadge('By P. Arulpandi');
    setShowBookForm(true);
    setActiveTab('books');
  };

  const openEditBookForm = (b: Book) => {
    setEditingBook(b);
    setTitle(b.title);
    setTamilTitle(b.tamilTitle || '');
    setAuthor(b.author);
    setPublisher(b.publisher);
    setIsbn(b.isbn);
    setCategory(b.category);
    setLanguage(b.language);
    setPrice(String(b.price));
    setMrp(String(b.mrp));
    setStock(String(b.stock));
    setPages(String(b.pages));
    setDescription(b.description);
    setCoverImage(b.coverImage || '');
    setBadge(b.badge || '');
    setShowBookForm(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setCoverImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    const numPrice = Math.max(1, Number(price) || 199);
    const numMrp = Math.max(numPrice, Number(mrp) || numPrice + 100);
    const numStock = Math.max(0, Number(stock) || 0);
    const numPages = Math.max(10, Number(pages) || 200);
    const grad = COVER_GRADIENTS[Math.floor(Math.random() * COVER_GRADIENTS.length)];

    if (editingBook) {
      onUpdateBook({
        ...editingBook,
        title: title.trim(),
        tamilTitle: tamilTitle.trim() || undefined,
        author: author.trim(),
        publisher: publisher.trim(),
        isbn: isbn.trim(),
        category,
        language,
        price: numPrice,
        mrp: numMrp,
        stock: numStock,
        pages: numPages,
        description: description.trim() || editingBook.description,
        coverImage: coverImage || undefined,
        badge: badge || undefined,
        formats: editingBook.formats.map((f, i) =>
          i === 0 ? { ...f, price: numPrice, mrp: numMrp } : f
        ),
      });
    } else {
      const created: Book = {
        id: `bk-${Date.now()}`,
        title: title.trim(),
        tamilTitle: tamilTitle.trim() || undefined,
        author: author.trim(),
        publisher: publisher.trim() || 'ArulPandi Books',
        isbn: isbn.trim() || '978-81-0000-000-0',
        category,
        language,
        price: numPrice,
        mrp: numMrp,
        rating: 4.8,
        reviewCount: 1,
        stock: numStock,
        pages: numPages,
        editionYear: 2026,
        coverGradient: grad.value,
        coverAccent: grad.accent,
        coverImage: coverImage || undefined,
        badge: badge || undefined,
        isAuthorsOwn: badge === 'By P. Arulpandi',
        isDealOfDay: badge === 'Deal of the Day',
        isBestseller: badge === 'Bestseller',
        description:
          description.trim() ||
          'Original publisher edition carefully stocked and quality-checked by ArulPandi BookHaven.',
        formats: [
          { type: 'Paperback', price: numPrice, mrp: numMrp },
          { type: 'Hardcover', price: numPrice + 200, mrp: numMrp + 250 },
        ],
        samplePages: [
          {
            pageNumber: 1,
            chapterTitle: 'Preview — Chapter 1',
            content:
              description.trim() ||
              'Thank you for browsing ArulPandi BookHaven. This book is available in genuine crisp print.',
          },
        ],
        reviews: [],
      };
      onAddBook(created);
    }
    setShowBookForm(false);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    onAddCoupon({
      code: newCouponCode.trim().toUpperCase(),
      discountPercent: Number(newCouponPercent) || 10,
      minOrder: Number(newCouponMin) || 299,
      description: `${newCouponPercent}% off on orders above ₹${newCouponMin}`,
      active: true,
    });
    setNewCouponCode('');
  };

  const handleCreateBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBannerTitle.trim()) return;
    onAddBanner({
      id: `bn-${Date.now()}`,
      tag: newBannerTag.trim().toUpperCase() || 'FEATURED OFFER',
      title: newBannerTitle.trim(),
      subtitle: newBannerSub.trim() || 'Explore our newly curated collection at ArulPandi BookHaven.',
      ctaText: 'Shop Now',
      filterCategory: 'All',
      bgGradient: 'from-[#0B1D3A] via-[#1B3B6F] to-[#0F2544]',
      accentColor: '#FBBF24',
      active: true,
    });
    setNewBannerTitle('');
    setNewBannerSub('');
  };

  const filteredAdminBooks = books.filter((b) => {
    if (!bookSearch.trim()) return true;
    const q = bookSearch.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.isbn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 pb-20 space-y-6">
      {/* Simplified Dignified Header with Mr. P. Arulpandi's Portrait */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-4">
          <img
            src="/arulpandi.jpg"
            alt="Mr. P. Arulpandi"
            className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-indigo-100 shadow-sm shrink-0"
          />
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
              Author & Store Owner Control Center
            </span>
            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              Welcome, Mr. P. Arulpandi
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Everything you need to run Book Heaven — clear, simple, and updated live.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={openNewBookForm}
            className="bg-[#0F2544] hover:bg-[#193866] text-amber-300 font-bold text-sm px-5 py-3 rounded-xl flex items-center gap-2 shadow cursor-pointer"
          >
            <Plus className="w-5 h-5" /> Add New Book
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className="bg-amber-400 hover:bg-amber-500 text-[#0F2544] font-extrabold text-sm px-5 py-3 rounded-xl flex items-center gap-2 shadow cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" /> Pending Orders ({pendingOrders.length})
          </button>
        </div>
      </div>

      {/* Clear 4-Tab Navigation Bar */}
      <div className="flex flex-wrap gap-2 no-print">
        {(
          [
            { id: 'overview', label: '1. Store Overview', icon: IndianRupee },
            { id: 'books', label: `2. Books & Stock (${books.length})`, icon: BookOpen },
            { id: 'orders', label: `3. Customer Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'offers', label: '4. Banners & Promo Codes', icon: Tag },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer border ${
                active
                  ? 'bg-[#0F2544] text-white border-[#0F2544] shadow'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 no-print">
          {/* Large Easy-to-Read KPI Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-500">Total Sales Revenue</p>
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                  <IndianRupee className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#0F2544] mt-3">
                ₹{totalRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-emerald-700 font-semibold mt-1">
                Across {orders.length} customer orders
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-500">Orders to Fulfill</p>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                  <Package className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#0F2544] mt-3">{pendingOrders.length}</p>
              <p className="text-xs text-slate-500 mt-1">New, packing, or in transit</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-500">Books Listed</p>
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-[#0F2544] mt-3">{books.length}</p>
              <p className="text-xs text-slate-500 mt-1">
                {books.reduce((s, b) => s + b.stock, 0)} total copies in stock
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-rose-200 p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-rose-700">Low Stock Alerts</p>
                <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-rose-700 mt-3">{lowStockBooks.length}</p>
              <p className="text-xs text-rose-600 font-semibold mt-1">
                Books with 5 or fewer copies left
              </p>
            </div>
          </div>

          {/* Low Stock Action Box + Latest Orders */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#0F2544] flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                Books Running Low on Stock
              </h2>
              {lowStockBooks.length === 0 ? (
                <p className="text-sm text-emerald-700 font-semibold py-6 text-center">
                  All books have healthy stock levels!
                </p>
              ) : (
                <div className="space-y-3">
                  {lowStockBooks.map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-rose-50/70 border border-rose-200"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-900 truncate">{b.title}</p>
                        <p className="text-xs text-rose-700 font-semibold">
                          Only {b.stock} copies remaining
                        </p>
                      </div>
                      <button
                        onClick={() => onUpdateBook({ ...b, stock: b.stock + 10 })}
                        className="bg-[#0F3D3E] hover:bg-[#165254] text-white text-xs font-bold px-3.5 py-2 rounded-lg whitespace-nowrap cursor-pointer"
                      >
                        + Add 10 Copies
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-extrabold text-[#0F2544]">Recent Customer Orders</h2>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-[#0F2544] hover:underline cursor-pointer"
                >
                  Manage All →
                </button>
              </div>
              <div className="space-y-3">
                {orders.slice(0, 4).map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">
                        {o.customerName}{' '}
                        <span className="text-xs font-semibold text-slate-400">({o.id})</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {o.items.length} book(s) • ₹{o.total} • {o.paymentMethod}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                        o.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : o.status === 'Shipped'
                          ? 'bg-blue-100 text-blue-800'
                          : o.status === 'Packing'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOOKS & STOCK MANAGEMENT */}
      {activeTab === 'books' && (
        <div className="space-y-5 no-print">
          {showBookForm && (
            <div className="bg-white rounded-2xl border-2 border-[#0F2544] p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                <h2 className="text-xl font-extrabold text-[#0F2544]">
                  {editingBook ? `Edit Book: ${editingBook.title}` : 'Add a New Book to Store'}
                </h2>
                <button
                  onClick={() => setShowBookForm(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSaveBook} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Book Title (English) *
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Parthiban Kanavu"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tamil Title (Optional)
                  </label>
                  <input
                    value={tamilTitle}
                    onChange={(e) => setTamilTitle(e.target.value)}
                    placeholder="எ.கா: பார்த்திபன் கனவு"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Author Name *
                  </label>
                  <input
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Kalki Krishnamurthy"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Book['category'])}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option value="Trading & Finance">Trading & Finance</option>
                    <option value="Mindset & Life">Mindset & Life</option>
                    <option value="Self-Help">Self-Help</option>
                    <option value="Tamil Classics">Tamil Classics</option>
                    <option value="Spiritual">Spiritual</option>
                    <option value="Biographies">Biographies</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as Book['language'])}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option value="Tamil">Tamil</option>
                    <option value="English">English</option>
                    <option value="Bilingual">Bilingual (Tamil + English)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Highlight Badge
                  </label>
                  <select
                    value={badge || ''}
                    onChange={(e) => setBadge(e.target.value as Book['badge'] | '')}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option value="">None</option>
                    <option value="By P. Arulpandi">By P. Arulpandi</option>
                    <option value="Bestseller">Bestseller</option>
                    <option value="Deal of the Day">Deal of the Day</option>
                    <option value="New Release">New Release</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Original MRP (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={mrp}
                    onChange={(e) => setMrp(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Copies in Stock *
                  </label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Publisher</label>
                  <input
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ISBN-13</label>
                  <input
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Book Cover Photo (Optional)
                  </label>
                  <label className="flex items-center justify-center gap-2 border border-dashed border-slate-400 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer">
                    <Upload className="w-4 h-4 text-[#0F2544]" />
                    {coverImage ? 'Cover Uploaded ✓ (Change)' : 'Upload Cover Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Book Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write 2-3 clear lines about why readers will enjoy this book..."
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowBookForm(false)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow cursor-pointer"
                  >
                    {editingBook ? 'Save Changes' : 'Publish Book Live'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Inventory Search + Quick Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                value={bookSearch}
                onChange={(e) => setBookSearch(e.target.value)}
                placeholder="Filter inventory by book title, author, or ISBN..."
                className="flex-1 min-w-[240px] border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                onClick={openNewBookForm}
                className="bg-[#0F3D3E] text-white font-bold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Book
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-3 px-2">Book</th>
                    <th className="py-3 px-2">Category</th>
                    <th className="py-3 px-2">Price / MRP</th>
                    <th className="py-3 px-2">Stock (Quick Adjust)</th>
                    <th className="py-3 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAdminBooks.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3">
                          <BookCover book={b} size="sm" />
                          <div className="min-w-0 max-w-[260px]">
                            <p className="font-bold text-slate-900 truncate">{b.title}</p>
                            <p className="text-xs text-slate-500 truncate">
                              {b.author} • {b.language}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-xs font-semibold text-slate-600">
                        {b.category}
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-extrabold text-[#0F2544]">₹{b.price}</span>
                        <span className="text-xs text-slate-400 line-through ml-1.5">₹{b.mrp}</span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => onUpdateBook({ ...b, stock: Math.max(0, b.stock - 1) })}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span
                            className={`font-extrabold min-w-[28px] text-center ${
                              b.stock <= 5 ? 'text-rose-600' : 'text-emerald-700'
                            }`}
                          >
                            {b.stock}
                          </span>
                          <button
                            onClick={() => onUpdateBook({ ...b, stock: b.stock + 1 })}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => openEditBookForm(b)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-pointer"
                            title="Edit Book"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteBook(b.id)}
                            className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                            title="Delete Book"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMER ORDERS & INVOICE PRINTING */}
      {activeTab === 'orders' && (
        <div className="space-y-4 no-print">
          {orders.map((order) => {
            const currentIdx = ORDER_STEPS.indexOf(order.status);
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-base text-[#0F2544]">{order.id}</span>
                      <span className="text-xs text-slate-400">{order.date}</span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          order.paymentStatus === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {order.paymentMethod} • {order.paymentStatus}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 mt-1">
                      {order.customerName} — {order.phone}
                    </p>
                    <p className="text-xs text-slate-600">
                      {order.address}, Pincode: <strong>{order.pincode}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`https://wa.me/${order.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${order.customerName}, your ArulPandi BookHaven Order ${order.id} is currently: ${order.status}. Thank you!`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" /> WhatsApp Buyer
                    </a>
                    <button
                      onClick={() => setInvoiceOrder(order)}
                      className="bg-[#0F3D3E] hover:bg-[#165254] text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" /> Print Invoice
                    </button>
                  </div>
                </div>

                {/* Ordered Books List */}
                <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 text-xs">
                  {order.items.map((it, i) => (
                    <div key={i} className="flex justify-between">
                      <span className="font-semibold text-slate-800">
                        {it.quantity}× {it.title} ({it.format})
                      </span>
                      <span className="font-bold text-slate-900">₹{it.price * it.quantity}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-[#0F2544]">
                    <span>Total Order Value</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>

                {/* 1-Click Visual Order Status Pipeline */}
                <div>
                  <p className="text-xs font-bold text-slate-500 mb-2">
                    Click a stage to update delivery status:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ORDER_STEPS.map((st, idx) => {
                      const done = idx <= currentIdx;
                      return (
                        <button
                          key={st}
                          onClick={() => onUpdateOrderStatus(order.id, st)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 border transition cursor-pointer ${
                            order.status === st
                              ? 'bg-[#0F3D3E] text-white border-[#0F3D3E] shadow'
                              : done
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-white text-slate-500 border-slate-200 hover:border-[#0F3D3E]'
                          }`}
                        >
                          {idx === 3 ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : idx === 2 ? (
                            <Truck className="w-3.5 h-3.5" />
                          ) : (
                            <Package className="w-3.5 h-3.5" />
                          )}
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: BANNERS & PROMO CODES */}
      {activeTab === 'offers' && (
        <div className="grid lg:grid-cols-2 gap-6 no-print">
          {/* Promo Coupons Manager */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F2544] flex items-center gap-2">
              <Tag className="w-5 h-5 text-amber-500" /> Discount Promo Codes
            </h2>
            <form onSubmit={handleCreateCoupon} className="grid grid-cols-3 gap-2">
              <input
                required
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
                placeholder="Code (e.g. PONGAL20)"
                className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold uppercase"
              />
              <input
                type="number"
                required
                value={newCouponPercent}
                onChange={(e) => setNewCouponPercent(e.target.value)}
                placeholder="% Off"
                className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
              />
              <button
                type="submit"
                className="bg-[#0F3D3E] text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                + Create Code
              </button>
            </form>
            <div className="space-y-2.5">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div>
                    <p className="font-extrabold text-sm text-[#0F2544]">{c.code}</p>
                    <p className="text-xs text-slate-500">{c.description}</p>
                  </div>
                  <button
                    onClick={() => onToggleCoupon(c.code)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer ${
                      c.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {c.active ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Homepage Banner Manager */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F2544] flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-blue-600" /> Homepage Offer Banners
            </h2>
            <form onSubmit={handleCreateBanner} className="space-y-2.5">
              <input
                required
                value={newBannerTitle}
                onChange={(e) => setNewBannerTitle(e.target.value)}
                placeholder="Banner Headline (e.g. Pongal Tamil Book Festival)"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-semibold"
              />
              <div className="flex gap-2">
                <input
                  value={newBannerTag}
                  onChange={(e) => setNewBannerTag(e.target.value)}
                  placeholder="Badge Tag"
                  className="w-1/3 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                />
                <input
                  value={newBannerSub}
                  onChange={(e) => setNewBannerSub(e.target.value)}
                  placeholder="Short subtitle..."
                  className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-500 text-[#0F2544] font-extrabold text-xs py-2.5 rounded-xl cursor-pointer"
              >
                + Add Live Homepage Banner
              </button>
            </form>

            <div className="space-y-2.5">
              {banners.map((bn) => (
                <div
                  key={bn.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-slate-900 truncate">{bn.title}</p>
                    <p className="text-xs text-slate-500 truncate">{bn.tag}</p>
                  </div>
                  <button
                    onClick={() => onToggleBanner(bn.id)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg shrink-0 cursor-pointer ${
                      bn.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {bn.active ? 'Showing' : 'Hidden'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE INVOICE MODAL */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <Logo variant="light" size="sm" />
              <div className="text-right text-xs">
                <p className="font-extrabold text-sm text-[#0F2544]">TAX INVOICE / PACKING SLIP</p>
                <p className="text-slate-500">Order: {invoiceOrder.id}</p>
                <p className="text-slate-500">{invoiceOrder.date}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-bold text-slate-400 uppercase">Bill & Ship To</p>
                <p className="font-bold text-slate-900 mt-1">{invoiceOrder.customerName}</p>
                <p className="text-slate-600">{invoiceOrder.address}</p>
                <p className="text-slate-600">Pincode: {invoiceOrder.pincode}</p>
                <p className="text-slate-600">Phone: {invoiceOrder.phone}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-400 uppercase">Payment</p>
                <p className="font-bold text-slate-900 mt-1">{invoiceOrder.paymentMethod}</p>
                <p className="text-emerald-700 font-bold">{invoiceOrder.paymentStatus}</p>
              </div>
            </div>

            <table className="w-full text-xs border-t border-b border-slate-200">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="py-2">Book Title</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoiceOrder.items.map((it, idx) => (
                  <tr key={idx}>
                    <td className="py-2 font-semibold text-slate-800">
                      {it.title} ({it.format})
                    </td>
                    <td className="py-2 text-center">{it.quantity}</td>
                    <td className="py-2 text-right font-bold">₹{it.price * it.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-right space-y-1 text-xs">
              <p className="text-slate-600">Subtotal: ₹{invoiceOrder.subtotal}</p>
              {invoiceOrder.discount > 0 && (
                <p className="text-emerald-700 font-semibold">
                  Discount ({invoiceOrder.couponCode}): -₹{invoiceOrder.discount}
                </p>
              )}
              <p className="text-lg font-extrabold text-[#0F2544]">
                Grand Total: ₹{invoiceOrder.total}
              </p>
            </div>

            <p className="text-[11px] text-center text-slate-400 pt-2">
              Thank you for reading with ArulPandi BookHaven • 100% Original Publisher Guarantee
            </p>

            <div className="flex justify-end gap-2 pt-2 no-print">
              <button
                onClick={() => setInvoiceOrder(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-[#0F3D3E] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
