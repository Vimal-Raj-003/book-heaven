import { LanguageMode } from '../types';

export const UI_TEXT: Record<
  LanguageMode,
  {
    searchPlaceholder: string;
    adminMode: string;
    storefrontMode: string;
    dealsOfDay: string;
    bestsellers: string;
    grandpasPicks: string;
    comboOffers: string;
    shopByAuthor: string;
    allBooks: string;
    addToCart: string;
    buyNow: string;
    lookInside: string;
    checkDelivery: string;
    originalGuarantee: string;
    codAvailable: string;
    easyReturns: string;
    whatsappOrder: string;
    freeDeliveryBanner: string;
  }
> = {
  en: {
    searchPlaceholder: 'Search by Book Title, Author, Publisher, or ISBN...',
    adminMode: 'Admin Panel (ArulPandi)',
    storefrontMode: 'View Live Store',
    dealsOfDay: 'Deals of the Day',
    bestsellers: 'Bestselling Books',
    grandpasPicks: "ArulPandi's Heritage Picks",
    comboOffers: 'Value Combo & Box Offers',
    shopByAuthor: 'Shop by Popular Authors',
    allBooks: 'Browse Full Catalog',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    lookInside: 'Look Inside (Sample Pages)',
    checkDelivery: 'Check Pincode Delivery',
    originalGuarantee: '100% Original Books',
    codAvailable: 'Cash on Delivery',
    easyReturns: '7-Day Easy Replacement',
    whatsappOrder: 'Order on WhatsApp',
    freeDeliveryBanner: 'Free Delivery across India on orders above ₹499 • Use code WELCOME10 for 10% OFF',
  },
  ta: {
    searchPlaceholder: 'புத்தகப் பெயர், எழுத்தாளர், பதிப்பகம் அல்லது ISBN தேடுங்கள்...',
    adminMode: 'நிர்வாகம் (ArulPandi)',
    storefrontMode: 'கடையைப் பார்',
    dealsOfDay: 'இன்றைய சிறப்பு சலுகைகள்',
    bestsellers: 'அதிகம் விற்பனையாகும் புத்தகங்கள்',
    grandpasPicks: 'அருள்பாண்டி சிறப்புத் தேர்வு',
    comboOffers: 'சிறப்பு காம்போ சலுகைகள்',
    shopByAuthor: 'பிரபல எழுத்தாளர்கள்',
    allBooks: 'அனைத்து புத்தகங்கள்',
    addToCart: 'கூடையில் சேர்',
    buyNow: 'இப்போதே வாங்கு',
    lookInside: 'உள்ளே படித்துப் பார் (மாதிரி பக்கங்கள்)',
    checkDelivery: 'பின்கோடு டெலிவரி சரிபார்',
    originalGuarantee: '100% அசல் புத்தகங்கள்',
    codAvailable: 'பொருள் வந்தபின் பணம் (COD)',
    easyReturns: '7-நாள் எளிய மாற்றம்',
    whatsappOrder: 'WhatsApp ஆர்டர்',
    freeDeliveryBanner: '₹499-க்கு மேல் இலவச டெலிவரி • WELCOME10 கோட் பயன்படுத்தி 10% தள்ளுபடி பெறுங்கள்',
  },
};
