import { useState, useEffect } from 'react';
import {
  Banner,
  Book,
  BookFormatType,
  CartItem,
  ComboOffer,
  Coupon,
  LanguageMode,
  Order,
  OrderStatus,
  Review,
} from './types';
import {
  INITIAL_BANNERS,
  INITIAL_BOOKS,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
} from './data/initialData';
import { Navbar } from './components/Navbar';
import { Storefront } from './components/Storefront';
import { BookDetailModal } from './components/BookDetailModal';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { LoginModal, LoggedInUser } from './components/LoginModal';
import { MyOrdersDrawer } from './components/MyOrdersDrawer';

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [books, setBooks] = useState<Book[]>(() => loadState('bh_books_v6', INITIAL_BOOKS));
  const [orders, setOrders] = useState<Order[]>(() => loadState('bh_orders_v4', INITIAL_ORDERS));
  const [banners, setBanners] = useState<Banner[]>(() =>
    loadState('bh_banners_v5', INITIAL_BANNERS)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    loadState('bh_coupons_v4', INITIAL_COUPONS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadState('bh_cart_v4', []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadState('bh_wishlist_v4', ['bk-ap-001', 'bk-ap-002'])
  );
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(() =>
    loadState('bh_user_v5', null)
  );
  const [loginOpen, setLoginOpen] = useState(false);
  const [ordersDrawerOpen, setOrdersDrawerOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [userPincode, setUserPincode] = useState('600001');
  const [lang, setLang] = useState<LanguageMode>('en');
  const [isAdminView, setIsAdminView] = useState(false);

  const [activeBook, setActiveBook] = useState<{ book: Book; openSample: boolean } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>('cart');
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('bh_books_v6', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('bh_orders_v4', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bh_banners_v5', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('bh_coupons_v4', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('bh_cart_v4', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bh_wishlist_v4', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('bh_user_v5', JSON.stringify(loggedInUser));
  }, [loggedInUser]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const addToCart = (book: Book, format: BookFormatType, price: number, mrp: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.bookId === book.id && i.format === format);
      if (existing) {
        return prev.map((i) =>
          i.bookId === book.id && i.format === format ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { bookId: book.id, format, price, mrp, quantity: 1 }];
    });
    showToast(`Added "${book.title}" (${format}) to Cart`);
  };

  const handleQuickAdd = (book: Book) => {
    const defaultFmt = book.formats[0] || { type: 'Paperback', price: book.price, mrp: book.mrp };
    addToCart(book, defaultFmt.type, defaultFmt.price, defaultFmt.mrp);
  };

  const handleBuyNow = (book: Book, format: BookFormatType, price: number, mrp: number) => {
    addToCart(book, format, price, mrp);
    setActiveBook(null);
    setCartInitialStep('checkout');
    setCartOpen(true);
  };

  const handleAddCombo = (combo: ComboOffer) => {
    combo.bookIds.forEach((id) => {
      const bk = books.find((b) => b.id === id);
      if (bk) {
        const discounted = Math.round(combo.comboPrice / combo.bookIds.length);
        addToCart(bk, bk.formats[0].type, discounted, bk.mrp);
      }
    });
    showToast(`Combo "${combo.title}" added to Cart!`);
    setCartInitialStep('cart');
    setCartOpen(true);
  };

  const handleUpdateQty = (bookId: string, format: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.bookId === bookId && i.format === format ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (bookId: string, format: string) => {
    setCart((prev) => prev.filter((i) => !(i.bookId === bookId && i.format === format)));
  };

  const handleToggleWishlist = (bookId: string) => {
    setWishlist((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const handleAddReview = (bookId: string, review: Omit<Review, 'id' | 'date' | 'verified'>) => {
    const newRev: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id !== bookId) return b;
        const updatedReviews = [newRev, ...b.reviews];
        return {
          ...b,
          reviews: updatedReviews,
          reviewCount: b.reviewCount + 1,
        };
      })
    );
    if (activeBook && activeBook.book.id === bookId) {
      setActiveBook((prev) =>
        prev
          ? {
              ...prev,
              book: {
                ...prev.book,
                reviews: [newRev, ...prev.book.reviews],
                reviewCount: prev.book.reviewCount + 1,
              },
            }
          : null
      );
    }
  };

  const handlePlaceOrder = (orderData: {
    customerName: string;
    phone: string;
    address: string;
    pincode: string;
    paymentMethod: Order['paymentMethod'];
    couponCode?: string;
    discount: number;
  }): Order => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const delivery = subtotal >= 499 ? 0 : 49;
    const total = subtotal - orderData.discount + delivery;

    const newOrder: Order = {
      id: `AP-2026-${Math.floor(1050 + Math.random() * 8900)}`,
      date: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: orderData.customerName,
      phone: orderData.phone,
      address: orderData.address,
      pincode: orderData.pincode,
      paymentMethod: orderData.paymentMethod,
      paymentStatus:
        orderData.paymentMethod === 'Cash on Delivery (COD)' ? 'Pending (COD)' : 'Paid',
      status: 'New Order',
      items: cart.map((c) => {
        const bk = books.find((b) => b.id === c.bookId);
        return {
          bookId: c.bookId,
          title: bk ? bk.title : 'Book',
          format: c.format,
          quantity: c.quantity,
          price: c.price,
        };
      }),
      subtotal,
      discount: orderData.discount,
      total,
      couponCode: orderData.couponCode,
    };

    // Decrement book stock automatically
    setBooks((prev) =>
      prev.map((b) => {
        const boughtQty = cart
          .filter((c) => c.bookId === b.id)
          .reduce((s, c) => s + c.quantity, 0);
        return boughtQty > 0 ? { ...b, stock: Math.max(0, b.stock - boughtQty) } : b;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9]">
      <Navbar
        books={books}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlist.length}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setCartOpen(true);
        }}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSelectBook={(book) => setActiveBook({ book, openSample: false })}
        isAdminView={isAdminView}
        onToggleAdminView={() => setIsAdminView((v) => !v)}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ta' : 'en'))}
        userPincode={userPincode}
        loggedInUser={loggedInUser}
        onOpenLogin={() => setLoginOpen(true)}
        onLogout={() => {
          setLoggedInUser(null);
          showToast('Logged out successfully.');
        }}
        onOpenMyOrders={() => setOrdersDrawerOpen(true)}
        ordersCount={orders.length}
      />

      <div className="flex-1">
        {isAdminView ? (
          <AdminDashboard
            books={books}
            orders={orders}
            banners={banners}
            coupons={coupons}
            onAddBook={(bk) => {
              setBooks((prev) => [bk, ...prev]);
              showToast(`Published "${bk.title}" live to storefront!`);
            }}
            onUpdateBook={(bk) => {
              setBooks((prev) => prev.map((item) => (item.id === bk.id ? bk : item)));
              showToast(`Updated "${bk.title}"`);
            }}
            onDeleteBook={(id) => {
              setBooks((prev) => prev.filter((item) => item.id !== id));
              showToast('Book removed from catalog.');
            }}
            onUpdateOrderStatus={(orderId: string, status: OrderStatus) => {
              setOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status } : o))
              );
              showToast(`Order ${orderId} marked as ${status}`);
            }}
            onToggleBanner={(bannerId) => {
              setBanners((prev) =>
                prev.map((bn) => (bn.id === bannerId ? { ...bn, active: !bn.active } : bn))
              );
            }}
            onAddBanner={(bn) => {
              setBanners((prev) => [bn, ...prev]);
              showToast('New homepage banner added live!');
            }}
            onAddCoupon={(cp) => {
              setCoupons((prev) => [cp, ...prev]);
              showToast(`Promo code ${cp.code} created!`);
            }}
            onToggleCoupon={(code) => {
              setCoupons((prev) =>
                prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
              );
            }}
          />
        ) : (
          <Storefront
            books={books}
            banners={banners}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenDetail={(book, openSample = false) => setActiveBook({ book, openSample })}
            onQuickAdd={handleQuickAdd}
            onAddCombo={handleAddCombo}
            lang={lang}
          />
        )}
      </div>

      {!isAdminView && (
        <Footer
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenAdmin={() => {
            setIsAdminView(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Book Detail Modal */}
      {activeBook && (
        <BookDetailModal
          book={activeBook.book}
          allBooks={books}
          initialOpenSample={activeBook.openSample}
          userPincode={userPincode}
          onUpdatePincode={setUserPincode}
          onClose={() => setActiveBook(null)}
          onAddToCart={addToCart}
          onBuyNow={handleBuyNow}
          onAddReview={handleAddReview}
          onSelectBook={(book) => setActiveBook({ book, openSample: false })}
          lang={lang}
        />
      )}

      {/* Cart & Checkout Drawer */}
      <CartCheckoutDrawer
        isOpen={cartOpen}
        initialStep={cartInitialStep}
        onClose={() => setCartOpen(false)}
        cart={cart}
        books={books}
        coupons={coupons}
        loggedInUser={loggedInUser}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        books={books}
        wishlistIds={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onQuickAdd={handleQuickAdd}
        onOpenDetail={(book) => setActiveBook({ book, openSample: false })}
      />

      {/* My Orders Drawer */}
      <MyOrdersDrawer
        isOpen={ordersDrawerOpen}
        onClose={() => setOrdersDrawerOpen(false)}
        orders={orders}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLoginSuccess={(u) => {
          setLoggedInUser(u);
          showToast(`Welcome, ${u.name}!`);
        }}
      />

      {/* Sleek Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0F2544] text-white px-5 py-3 rounded-xl shadow-2xl border border-sky-400/40 text-sm font-bold animate-bounce no-print">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
