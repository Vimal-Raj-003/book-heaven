import React, { useState, useEffect } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Tag,
  CheckCircle2,
  Smartphone,
  Banknote,
  CreditCard,
  ShieldCheck,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { Book, CartItem, Coupon, Order } from '../types';
import { BookCover } from './BookCover';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  initialStep?: 'cart' | 'checkout';
  onClose: () => void;
  cart: CartItem[];
  books: Book[];
  coupons: Coupon[];
  loggedInUser: { name: string; email: string; phone: string } | null;
  onUpdateQty: (bookId: string, format: string, delta: number) => void;
  onRemoveItem: (bookId: string, format: string) => void;
  onPlaceOrder: (orderData: {
    customerName: string;
    phone: string;
    address: string;
    pincode: string;
    paymentMethod: Order['paymentMethod'];
    couponCode?: string;
    discount: number;
  }) => Order;
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  isOpen,
  initialStep = 'cart',
  onClose,
  cart,
  books,
  coupons,
  loggedInUser,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>(initialStep);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  // Checkout form state
  const [customerName, setCustomerName] = useState(loggedInUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(loggedInUser?.email || '');
  const [phone, setPhone] = useState(loggedInUser?.phone || '');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('600001');
  const [paymentMethod, setPaymentMethod] =
    useState<Order['paymentMethod']>('Cash on Delivery (COD)');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  // Fix: Sync step when drawer opens (e.g. Buy Now -> checkout, Cart -> cart) & prefill logged-in user
  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      if (loggedInUser) {
        setCustomerName((prev) => prev || loggedInUser.name);
        setCustomerEmail((prev) => prev || loggedInUser.email);
        setPhone((prev) => prev || loggedInUser.phone);
      }
    }
  }, [isOpen, initialStep, loggedInUser]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mrpTotal = cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 49;

  const discount =
    appliedCoupon && subtotal >= appliedCoupon.minOrder
      ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
      : 0;
  const grandTotal = subtotal - discount + deliveryFee;

  const handleApplyCoupon = (codeToTry?: string) => {
    const code = (codeToTry || couponInput).trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === code && c.active);
    if (!found) {
      setCouponError('Invalid or expired coupon code.');
      setAppliedCoupon(null);
      return;
    }
    if (subtotal < found.minOrder) {
      setCouponError(`Minimum order of ₹${found.minOrder} required for ${found.code}.`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(found);
    setCouponInput(found.code);
    setCouponError('');
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const order = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      paymentMethod,
      couponCode: appliedCoupon?.code,
      discount,
    });
    setConfirmedOrder(order);
    setStep('success');
  };

  const resetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="bg-[#0F2544] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-base">
              {step === 'cart'
                ? `Your Book Cart (${cart.reduce((s, i) => s + i.quantity, 0)})`
                : step === 'checkout'
                ? 'Fast Indian Checkout'
                : 'Order Confirmed!'}
            </h2>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: CART */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="font-bold text-slate-700">Your book cart is empty</p>
                  <p className="text-xs text-slate-500">
                    Explore Tamil classics, self-help bestsellers, and exam guides!
                  </p>
                  <button
                    onClick={resetAndClose}
                    className="bg-[#0F2544] text-amber-300 font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  {/* Free Delivery Progress */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs font-semibold text-emerald-800">
                    {subtotal >= 499 ? (
                      <span>🎉 You unlocked FREE Express Delivery across India!</span>
                    ) : (
                      <span>
                        Add <strong>₹{499 - subtotal}</strong> more to unlock{' '}
                        <strong>FREE Delivery</strong>!
                      </span>
                    )}
                  </div>

                  {cart.map((item) => {
                    const book = books.find((b) => b.id === item.bookId);
                    if (!book) return null;
                    return (
                      <div
                        key={`${item.bookId}-${item.format}`}
                        className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200"
                      >
                        <BookCover book={book} size="sm" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2">
                            {book.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Format: <strong>{item.format}</strong>
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div>
                              <span className="font-extrabold text-sm text-[#0F2544]">
                                ₹{item.price * item.quantity}
                              </span>
                              <span className="text-[11px] text-slate-400 line-through ml-1.5">
                                ₹{item.mrp * item.quantity}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => onUpdateQty(item.bookId, item.format, -1)}
                                className="w-6 h-6 rounded bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold w-5 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQty(item.bookId, item.format, 1)}
                                className="w-6 h-6 rounded bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => onRemoveItem(item.bookId, item.format)}
                                className="ml-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Coupon Box */}
                  <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Tag className="w-3.5 h-3.5 text-indigo-600" /> Apply Promo Code
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter code (e.g. WELCOME10)"
                        className="flex-1 bg-white border border-indigo-300 rounded-lg px-3 py-1.5 text-xs font-bold uppercase focus:outline-none"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="bg-indigo-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {coupons
                        .filter((c) => c.active)
                        .map((c) => (
                          <button
                            key={c.code}
                            onClick={() => handleApplyCoupon(c.code)}
                            className="text-[10px] font-bold bg-white border border-dashed border-indigo-500 text-indigo-700 px-2 py-0.5 rounded cursor-pointer hover:bg-indigo-100"
                          >
                            Tap: {c.code} ({c.discountPercent}% OFF)
                          </button>
                        ))}
                    </div>
                    {couponError && <p className="text-[11px] font-bold text-rose-600">{couponError}</p>}
                    {appliedCoupon && (
                      <p className="text-[11px] font-bold text-emerald-700">
                        ✓ {appliedCoupon.code} applied! You save ₹{discount}.
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-2.5">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Total MRP</span>
                    <span className="line-through">₹{mrpTotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 font-semibold">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Coupon Discount ({appliedCoupon?.code})</span>
                      <span>- ₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-700">
                    <span>Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-emerald-700 font-bold' : ''}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[#0F2544] pt-2 border-t border-slate-200">
                    <span>Grand Total</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>
                <button
                  onClick={() => setStep('checkout')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-sm shadow transition cursor-pointer"
                >
                  Proceed to Checkout (₹{grandTotal}) →
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmitCheckout} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="text-xs font-bold text-[#0F2544] hover:underline cursor-pointer"
              >
                ← Back to Cart
              </button>

              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F2544]">1. Delivery Details</h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Email ID (for Order Receipt) *"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (for Delivery & WhatsApp Updates) *"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full Address (House No., Street, Landmark, City) *"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="6-Digit Pincode *"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="space-y-2.5 pt-2">
                <h3 className="text-sm font-extrabold text-[#0F2544]">2. Select Payment Method</h3>
                {(
                  [
                    {
                      id: 'UPI (GPay / PhonePe)',
                      label: 'UPI — GPay / PhonePe / Paytm',
                      sub: 'Instant & Zero Extra Charge',
                      icon: Smartphone,
                    },
                    {
                      id: 'Cash on Delivery (COD)',
                      label: 'Cash on Delivery (COD)',
                      sub: 'Pay in cash when book arrives at your door',
                      icon: Banknote,
                    },
                    {
                      id: 'Card',
                      label: 'Credit / Debit Card',
                      sub: 'Visa, Mastercard, RuPay',
                      icon: CreditCard,
                    },
                  ] as const
                ).map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition ${
                        active
                          ? 'border-indigo-600 bg-indigo-50/70'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={active}
                        onChange={() => setPaymentMethod(pm.id)}
                        className="accent-[#0F2544]"
                      />
                      <pm.icon className="w-5 h-5 text-[#0F2544] shrink-0" />
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">{pm.label}</p>
                        <p className="text-[11px] text-slate-500">{pm.sub}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between text-sm font-extrabold text-[#0F2544]">
                <span>Amount Payable</span>
                <span>₹{grandTotal}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-sm shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" />
                Place Order Safely • ₹{grandTotal}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 'success' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif-brand text-2xl font-bold text-[#0F2544]">
              Thank You, {confirmedOrder.customerName}!
            </h3>
            <p className="text-sm text-slate-600">
              Your order <strong className="text-[#0F2544]">{confirmedOrder.id}</strong> has been
              received by <strong>ArulPandi BookHaven</strong>.
            </p>
            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 text-left text-xs space-y-1.5">
              <p>
                <strong>Payment:</strong> {confirmedOrder.paymentMethod} ({confirmedOrder.paymentStatus})
              </p>
              <p>
                <strong>Total Paid/Due:</strong> ₹{confirmedOrder.total}
              </p>
              <p>
                <strong>Deliver To:</strong> {confirmedOrder.address}, {confirmedOrder.pincode}
              </p>
            </div>
            <p className="text-xs text-emerald-700 font-semibold">
              Tip: Switch to &ldquo;Admin Panel (ArulPandi)&rdquo; in the top bar to see this new
              order live & print its invoice!
            </p>
            <div className="flex flex-col w-full gap-2 pt-2">
              <a
                href={`https://wa.me/919840012345?text=${encodeURIComponent(
                  `Hi ArulPandi BookHaven! I just placed Order ${confirmedOrder.id} for ₹${confirmedOrder.total}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Send Confirmation on WhatsApp
              </a>
              <button
                onClick={resetAndClose}
                className="w-full bg-[#0F2544] text-white font-bold py-3 rounded-xl text-sm cursor-pointer"
              >
                Continue Exploring Books
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
