import React from 'react';
import { PhoneCall, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenAdmin }) => {
  return (
    <footer className="bg-[#0B192C] text-slate-300 mt-12 border-t border-blue-900/50 no-print">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <Logo variant="dark" size="sm" />
          <p className="text-xs leading-relaxed text-slate-400">
            Founded with love for lifelong reading by <strong>Mr. ArulPandi</strong>. Bringing 100%
            authentic Tamil literature, English bestsellers, spiritual classics, and exam guides to
            every doorstep in India.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
            <ShieldCheck className="w-4 h-4" /> Verified Authentic Publisher Partner
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white text-sm mb-3">Popular Sections</h4>
          <ul className="space-y-2 text-xs">
            {['Trading & Finance', 'Mindset & Life'].map(
              (cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-sky-300 transition cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-sm mb-3">Reader Assurance</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>• 100% Original Prints Only</li>
            <li>• Cash on Delivery & Instant UPI</li>
            <li>• Free Delivery above ₹499</li>
            <li>• 7-Day Easy Replacement Policy</li>
            <li>
              <button
                onClick={onOpenAdmin}
                className="text-sky-300 hover:underline font-semibold cursor-pointer mt-1"
              >
                Owner Login (Mr. ArulPandi Admin) →
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs">
          <h4 className="font-bold text-white text-sm mb-3">Contact Book Heaven</h4>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <span>Book Heaven by P. Arulpandi • Chennai, Tamil Nadu, India</span>
          </p>
          <p className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>+91 98400 12345 (9 AM – 8 PM IST)</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>care@bookheaven.in</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} <strong>Book Heaven</strong> • Author P. Arulpandi. All rights reserved.
      </div>
    </footer>
  );
};
