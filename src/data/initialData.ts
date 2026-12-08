import { Banner, Book, ComboOffer, Coupon, Order } from '../types';

export const CATEGORIES = [
  { id: 'All', label: 'All Books', tamil: 'அனைத்து புத்தகங்கள்', icon: '📚' },
  { id: 'Trading & Finance', label: 'Trading & Finance', tamil: 'பங்குச்சந்தை & நிதி', icon: '📈' },
  { id: 'Mindset & Life', label: 'Mindset & Life', tamil: 'மனநிலை & வாழ்க்கை', icon: '🧠' },
] as const;

// Exclusively Mr. P. Arulpandi's Published Books
export const INITIAL_BOOKS: Book[] = [
  {
    id: 'bk-ap-001',
    title: 'The Costly Mistakes Nobody Warns You About',
    author: 'P. Arulpandi',
    publisher: 'Book Heaven Editions',
    isbn: '978-15-4576-429-8',
    amazonUrl: 'https://www.amazon.in/dp/1545764298',
    category: 'Trading & Finance',
    language: 'English',
    price: 299,
    mrp: 449,
    rating: 4.9,
    reviewCount: 412,
    stock: 25,
    pages: 228,
    editionYear: 2026,
    coverGradient: 'from-[#0F2544] via-[#1B3B6F] to-[#0B192C]',
    coverAccent: '#60A5FA',
    coverImage: 'https://m.media-amazon.com/images/I/41jDHM8y8DL._SY445_SX342_ML2_.jpg',
    badge: 'Bestseller',
    isBestseller: true,
    isAuthorsOwn: true,
    description:
      'A practical, straight-talking guide to avoiding hidden financial traps and protecting your hard-earned money. Written from decades of real banking and market experience.',
    formats: [
      { type: 'Paperback', price: 299, mrp: 449 },
      { type: 'Hardcover', price: 499, mrp: 699 },
      { type: 'E-Book', price: 179, mrp: 299 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Chapter 1: Why Smart People Fall Into Silent Money Traps',
        content:
          'Most people do not lose wealth because of one dramatic disaster — they lose it slowly through small, unexamined financial decisions nobody warned them about. Over decades in banking, I saw hardworking families make the same avoidable mistakes again and again.',
      },
      {
        pageNumber: 2,
        chapterTitle: 'Chapter 2: Protecting Capital Before Chasing Returns',
        content:
          'Before you ask "How much can I make?", always ask "What is the hidden downside?" Real financial security begins the day you build simple guardrails around your savings, insurance, loans, and investments.',
      },
    ],
    reviews: [
      {
        id: 'r-ap-1',
        userName: 'Suresh Ramanathan',
        city: 'Chennai',
        rating: 5,
        comment:
          'Eye-opening book! Every salaried person and retiree should read this. Practical wisdom straight from real banking experience.',
        date: '2026-12-02',
        verified: true,
      },
      {
        id: 'r-ap-2',
        userName: 'Nithya Krishnan',
        city: 'Coimbatore',
        rating: 5,
        comment:
          'Very simple English, zero jargon. Already saved me from a bad investment scheme!',
        date: '2026-11-26',
        verified: true,
      },
    ],
  },
  {
    id: 'bk-ap-002',
    title: 'Day Trading Techniques Without Technicalities',
    author: 'P. Arulpandi',
    publisher: 'Pen2Publishing',
    isbn: '978-93-9012-842-1',
    amazonUrl: 'https://www.amazon.in/dp/B08BS3DQZN',
    category: 'Trading & Finance',
    language: 'English',
    price: 199,
    mrp: 349,
    rating: 4.8,
    reviewCount: 684,
    stock: 20,
    pages: 210,
    editionYear: 2026,
    coverGradient: 'from-[#0F2544] via-[#1E3A8A] to-[#0F172A]',
    coverAccent: '#93C5FD',
    coverImage: 'https://m.media-amazon.com/images/I/71BBw7EcRpL._SY522_.jpg',
    badge: 'Deal of the Day',
    isDealOfDay: true,
    isBestseller: true,
    isAuthorsOwn: true,
    description:
      'More than 30 simple, effective, and profitable day trading techniques explained without overwhelming technical jargon. Covers stocks, indices, commodities, price action, ATR/ADX risk management, and emotional discipline.',
    formats: [
      { type: 'E-Book', price: 199, mrp: 349 },
      { type: 'Paperback', price: 299, mrp: 450 },
      { type: 'Hardcover', price: 499, mrp: 699 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Introduction: Trading Doesn’t Need 20 Indicators',
        content:
          'Charts become confusing when traders crowd them with dozens of conflicting lines. In this book, you will learn over 30 clean, repeatable price-action techniques that work in real Indian and global markets.',
      },
      {
        pageNumber: 2,
        chapterTitle: 'Rule #1: Controlling Risk With ATR Stop-Loss',
        content:
          'A profitable trader is first a disciplined risk manager. Using the Average True Range (ATR) in plain steps lets you place logical stop-losses that protect your capital without getting shaken out by normal noise.',
      },
    ],
    reviews: [
      {
        id: 'r-ap-3',
        userName: 'Arjun Venkatesh',
        city: 'Bengaluru',
        rating: 5,
        comment:
          'Finally a trading book that explains concepts clearly without overcomplicating charts. Worth 10x the price.',
        date: '2026-12-01',
        verified: true,
      },
    ],
  },
  {
    id: 'bk-ap-003',
    title: "Don't Trade Before Learning These 14 Candlestick Patterns",
    author: 'P. Arulpandi',
    publisher: 'Pen2Publishing',
    isbn: '978-93-8941-214-7',
    category: 'Trading & Finance',
    language: 'English',
    price: 285,
    mrp: 399,
    rating: 4.8,
    reviewCount: 530,
    stock: 4, // Low stock alert in Admin
    pages: 184,
    editionYear: 2026,
    coverGradient: 'from-[#0F2544] via-[#1D4ED8] to-[#0B192C]',
    coverAccent: '#60A5FA',
    coverImage: 'https://covers.openlibrary.org/b/id/13198828-L.jpg',
    badge: 'Bestseller',
    isBestseller: true,
    isAuthorsOwn: true,
    description:
      'Master the 14 highest-probability candlestick patterns every stock, F&O, and swing trader must recognize before placing a trade. Features clear entry triggers, stop-loss placement, and real chart psychology.',
    formats: [
      { type: 'Paperback', price: 285, mrp: 399 },
      { type: 'E-Book', price: 149, mrp: 249 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Why Candlesticks Reveal Crowd Psychology',
        content:
          'Every single candlestick tells a story of the battle between buyers and sellers. When you learn to read these 14 core patterns in context, you stop guessing and start reading market intent.',
      },
    ],
    reviews: [
      {
        id: 'r-ap-4',
        userName: 'Karthik Meyyappan',
        city: 'Madurai',
        rating: 5,
        comment:
          'Crisp diagrams and direct rules. I keep this book right next to my trading desk!',
        date: '2026-11-29',
        verified: true,
      },
    ],
  },
  {
    id: 'bk-ap-004',
    title: 'Factory Settings: Unlearn the Default Thinking Installed in You',
    author: 'P. Arulpandi',
    publisher: 'Book Heaven Editions',
    isbn: '978-93-9188-402-5',
    category: 'Mindset & Life',
    language: 'English',
    price: 299,
    mrp: 449,
    rating: 4.9,
    reviewCount: 318,
    stock: 19,
    pages: 240,
    editionYear: 2026,
    coverGradient: 'from-[#0F2544] via-[#2563EB] to-[#1E1B4B]',
    coverAccent: '#93C5FD',
    badge: 'New Release',
    isAuthorsOwn: true,
    description:
      'Just like a smartphone comes with default factory settings, our minds carry invisible habits and limiting beliefs installed early in life. Learn how to reset your mental defaults for clarity, confidence, and independent thinking.',
    formats: [
      { type: 'Paperback', price: 299, mrp: 449 },
      { type: 'Hardcover', price: 479, mrp: 650 },
      { type: 'E-Book', price: 169, mrp: 299 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Chapter 1: Who Installed Your Default Settings?',
        content:
          'Before you ever chose your own philosophy, society, fear, and routine wrote scripts into your daily reactions. Growth begins the moment you inspect those defaults and consciously rewrite them.',
      },
    ],
    reviews: [],
  },
  {
    id: 'bk-ap-005',
    title: 'How to Be Liked by Everyone You Meet',
    author: 'P. Arulpandi',
    publisher: 'Book Heaven Editions',
    isbn: '978-93-9188-519-0',
    category: 'Mindset & Life',
    language: 'English',
    price: 279,
    mrp: 399,
    rating: 4.8,
    reviewCount: 276,
    stock: 16,
    pages: 196,
    editionYear: 2026,
    coverGradient: 'from-[#162C4E] via-[#1E3A5F] to-[#0B192C]',
    coverAccent: '#7DD3FC',
    badge: 'New Release',
    isAuthorsOwn: true,
    description:
      'Master the art of winning hearts, earning genuine respect, and building meaningful personal and professional relationships without ever being fake.',
    formats: [
      { type: 'Paperback', price: 279, mrp: 399 },
      { type: 'E-Book', price: 149, mrp: 249 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Chapter 1: The Magnetism of Genuine Listening',
        content:
          'People rarely remember every brilliant sentence you speak, but they never forget how deeply respected and understood they felt in your presence.',
      },
    ],
    reviews: [],
  },
  {
    id: 'bk-ap-006',
    title: 'Trading Smarter, Not Harder',
    author: 'P. Arulpandi',
    publisher: 'Book Heaven Editions',
    isbn: '978-93-9188-610-4',
    category: 'Trading & Finance',
    language: 'English',
    price: 319,
    mrp: 475,
    rating: 4.8,
    reviewCount: 245,
    stock: 3, // Low stock alert in Admin
    pages: 224,
    editionYear: 2026,
    coverGradient: 'from-[#0B1D3A] via-[#1E3A8A] to-[#0F2544]',
    coverAccent: '#60A5FA',
    badge: 'Deal of the Day',
    isDealOfDay: true,
    isAuthorsOwn: true,
    description:
      'Stop over-trading and staring at screens all day. Build a calm, structured, high-conviction trading routine that respects your time and protects your peace of mind.',
    formats: [
      { type: 'Paperback', price: 319, mrp: 475 },
      { type: 'E-Book', price: 179, mrp: 299 },
    ],
    samplePages: [
      {
        pageNumber: 1,
        chapterTitle: 'Chapter 1: Fewer Trades, Better Decisions',
        content:
          'Activity is not profitability. The smartest traders wait patiently for high-clarity setups and let discipline do the heavy lifting.',
      },
    ],
    reviews: [],
  },
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'bn-1',
    tag: 'OFFICIAL ONLINE BOOKSTORE • UP TO 45% OFF',
    title: 'Welcome to Book Heaven',
    subtitle:
      'Practical, jargon-free books on Stock Market Trading, Money Protection & Mindset. 100% Original Prints • Free Delivery above ₹499.',
    ctaText: 'Explore Books',
    filterCategory: 'All',
    bgGradient: 'from-[#0B1D3A] via-[#132F5C] to-[#1E3A5F]',
    accentColor: '#FBBF24',
    active: true,
  },
  {
    id: 'bn-2',
    tag: 'FEATURED FINANCE RELEASE',
    title: 'The Costly Mistakes Nobody Warns You About',
    subtitle:
      'A practical guide to avoiding hidden financial traps and protecting your hard-earned money.',
    ctaText: 'Shop Finance Books',
    filterCategory: 'Trading & Finance',
    bgGradient: 'from-[#451A03] via-[#78350F] to-[#451A03]',
    accentColor: '#FDE68A',
    active: true,
  },
  {
    id: 'bn-3',
    tag: 'MINDSET & PERSONAL MASTERY',
    title: 'Factory Settings & How to Be Liked by Everyone',
    subtitle:
      'Unlearn default habits, sharpen your thinking, and build lasting relationships. Use code WELCOME10 for 10% OFF.',
    ctaText: 'Browse Mindset Books',
    filterCategory: 'Mindset & Life',
    bgGradient: 'from-[#064E3B] via-[#065F46] to-[#022C22]',
    accentColor: '#6EE7B7',
    active: true,
  },
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'combo-1',
    title: 'Complete Trader Mastery Pack (3 Books)',
    subtitle: 'Day Trading Techniques + 14 Candlestick Patterns + Trading Smarter',
    bookIds: ['bk-ap-002', 'bk-ap-003', 'bk-ap-006'],
    comboPrice: 699,
    originalTotal: 1223,
    tag: 'SAVE 43%',
  },
  {
    id: 'combo-2',
    title: 'Money Protection & Mindset Duo',
    subtitle: 'The Costly Mistakes Nobody Warns You About + Factory Settings',
    bookIds: ['bk-ap-001', 'bk-ap-004'],
    comboPrice: 499,
    originalTotal: 898,
    tag: 'READER FAVORITE',
  },
  {
    id: 'combo-3',
    title: 'Complete 6-Book Collector Library',
    subtitle: 'All 6 Books — Trading, Finance & Personal Mastery Box Set',
    bookIds: ['bk-ap-001', 'bk-ap-002', 'bk-ap-003', 'bk-ap-004', 'bk-ap-005', 'bk-ap-006'],
    comboPrice: 1299,
    originalTotal: 2570,
    tag: 'SAVE 49%',
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'WELCOME10',
    discountPercent: 10,
    minOrder: 299,
    description: '10% off on orders above ₹299',
    active: true,
  },
  {
    code: 'HEAVEN15',
    discountPercent: 15,
    minOrder: 799,
    description: '15% off on orders above ₹799',
    active: true,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'BH-2026-1042',
    date: '2026-12-08 09:40 AM',
    customerName: 'Ramesh Babu',
    phone: '+91 98401 22415',
    address: '42, Anna Nagar 2nd Avenue, Chennai, Tamil Nadu',
    pincode: '600040',
    paymentMethod: 'UPI (GPay / PhonePe)',
    paymentStatus: 'Paid',
    status: 'New Order',
    items: [
      {
        bookId: 'bk-ap-001',
        title: 'The Costly Mistakes Nobody Warns You About',
        format: 'Paperback',
        quantity: 1,
        price: 299,
      },
      {
        bookId: 'bk-ap-002',
        title: 'Day Trading Techniques Without Technicalities',
        format: 'Paperback',
        quantity: 1,
        price: 299,
      },
    ],
    subtotal: 598,
    discount: 60,
    total: 538,
    couponCode: 'WELCOME10',
  },
  {
    id: 'BH-2026-1041',
    date: '2026-12-07 06:15 PM',
    customerName: 'Priyadharshini K.',
    phone: '+91 94432 88109',
    address: '18, KK Nagar Main Road, Madurai, Tamil Nadu',
    pincode: '625020',
    paymentMethod: 'Cash on Delivery (COD)',
    paymentStatus: 'Pending (COD)',
    status: 'Packing',
    items: [
      {
        bookId: 'bk-ap-003',
        title: "Don't Trade Before Learning These 14 Candlestick Patterns",
        format: 'Paperback',
        quantity: 2,
        price: 285,
      },
    ],
    subtotal: 570,
    discount: 0,
    total: 570,
  },
  {
    id: 'BH-2026-1040',
    date: '2026-12-06 02:20 PM',
    customerName: 'Senthil Nathan',
    phone: '+91 97890 55412',
    address: '7B, Race Course Road, Coimbatore, Tamil Nadu',
    pincode: '641018',
    paymentMethod: 'UPI (GPay / PhonePe)',
    paymentStatus: 'Paid',
    status: 'Shipped',
    items: [
      {
        bookId: 'bk-ap-004',
        title: 'Factory Settings: Unlearn the Default Thinking Installed in You',
        format: 'Paperback',
        quantity: 1,
        price: 299,
      },
      {
        bookId: 'bk-ap-005',
        title: 'How to Be Liked by Everyone You Meet',
        format: 'Paperback',
        quantity: 1,
        price: 279,
      },
    ],
    subtotal: 578,
    discount: 0,
    total: 578,
  },
];
