import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const iconSize = size === 'sm' ? 34 : size === 'lg' ? 50 : 40;
  const isDark = variant === 'dark';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Classic BH Open-Book Emblem — Deep Royal Navy + Warm Gold */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-label="Book Heaven Logo"
      >
        <defs>
          <linearGradient id="bhGoldGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDE68A" />
            <stop offset="0.5" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="bhNavyGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E3A5F" />
            <stop offset="1" stopColor="#0B192C" />
          </linearGradient>
        </defs>

        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="url(#bhNavyGrad)"
          stroke="url(#bhGoldGrad)"
          strokeWidth="2.2"
        />

        {/* Open Book Left Page */}
        <path
          d="M11 20C18 18 25 19.2 32 24.2V46.5C25 41.8 18 40.5 11 42.5V20Z"
          fill="#FFFBEB"
          stroke="#F59E0B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Open Book Right Page */}
        <path
          d="M53 20C46 18 39 19.2 32 24.2V46.5C39 41.8 46 40.5 53 42.5V20Z"
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Crisp B & H Monogram */}
        <text
          x="21.5"
          y="36.5"
          textAnchor="middle"
          fill="#0F2544"
          fontSize="15.5"
          fontWeight="800"
          fontFamily="Playfair Display, Georgia, serif"
        >
          B
        </text>
        <text
          x="42.5"
          y="36.5"
          textAnchor="middle"
          fill="#B45309"
          fontSize="15.5"
          fontWeight="800"
          fontFamily="Playfair Display, Georgia, serif"
        >
          H
        </text>

        <path
          d="M11 46.5C18 44.5 25 45.8 32 50.5C39 45.8 46 44.5 53 46.5"
          stroke="url(#bhGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="leading-tight">
        <span
          className={`font-serif-brand font-extrabold tracking-tight block ${
            size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]'
          } ${isDark ? 'text-white' : 'text-[#0F2544]'}`}
        >
          Book <span className={isDark ? 'text-amber-400' : 'text-amber-600'}>Heaven</span>
        </span>
        <p
          className={`text-[10px] sm:text-[11px] font-medium tracking-wide ${
            isDark ? 'text-amber-200/85' : 'text-slate-500'
          }`}
        >
          Official Online Bookstore
        </p>
      </div>
    </div>
  );
};
