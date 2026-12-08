import React, { useState } from 'react';
import { Book } from '../types';

interface BookCoverProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BookCover: React.FC<BookCoverProps> = ({ book, size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'sm'
      ? 'w-14 h-20 sm:w-16 sm:h-24'
      : size === 'lg'
      ? 'w-44 h-64 sm:w-56 sm:h-80'
      : 'w-28 h-42 sm:w-36 sm:h-52';

  const hasRealCover = Boolean(book.coverImage) && !imgError;

  return (
    <div className={`relative inline-block shrink-0 ${className}`}>
      {/* Realistic Physical Book Pages Block on Right Edge */}
      <div
        className="absolute top-1 bottom-1 -right-1.5 w-2 rounded-r-sm bg-gradient-to-r from-[#E8E2D5] via-[#FAF7F2] to-[#DDD5C5] border-y border-r border-slate-300/80 shadow-xs pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Front Book Cover */}
      <div
        className={`relative rounded-r-md rounded-l-[3px] overflow-hidden shadow-[0_10px_22px_-6px_rgba(15,61,62,0.35)] border border-black/15 ${dimensions}`}
      >
        {hasRealCover ? (
          <img
            src={book.coverImage}
            alt={book.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover bg-slate-100"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${book.coverGradient} text-white select-none flex flex-col justify-between p-2.5 sm:p-3`}
          >
            {/* Decorative Inner Frame */}
            <div
              className="absolute inset-2 rounded border opacity-30 pointer-events-none"
              style={{ borderColor: book.coverAccent }}
            />
            <div className="relative z-10 flex items-center justify-between pl-1.5">
              <span
                className={`uppercase tracking-wider font-bold rounded px-1.5 py-0.5 bg-black/35 text-teal-100 ${
                  size === 'sm' ? 'text-[7px]' : 'text-[9px]'
                }`}
              >
                {book.language}
              </span>
              {size !== 'sm' && (
                <span className="text-[9px] text-white/75 font-medium">{book.editionYear}</span>
              )}
            </div>
            <div className="relative z-10 pl-1.5 my-auto">
              <div
                className="w-6 h-0.5 rounded-full mb-1.5"
                style={{ backgroundColor: book.coverAccent }}
              />
              <h4
                className={`font-serif-brand font-bold leading-snug line-clamp-3 text-white drop-shadow-sm ${
                  size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-xl' : 'text-xs sm:text-sm'
                }`}
              >
                {book.title}
              </h4>
              {book.tamilTitle && size !== 'sm' && (
                <p
                  className={`mt-1 text-teal-100/90 line-clamp-1 font-medium ${
                    size === 'lg' ? 'text-xs' : 'text-[10px]'
                  }`}
                >
                  {book.tamilTitle}
                </p>
              )}
            </div>
            <div className="relative z-10 pl-1.5 border-t border-white/15 pt-1.5">
              <p
                className={`font-semibold text-white/95 truncate ${
                  size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-sm' : 'text-[10px] sm:text-[11px]'
                }`}
              >
                {book.author}
              </p>
              {size !== 'sm' && (
                <p className="text-[9px] text-white/65 truncate">{book.publisher}</p>
              )}
            </div>
          </div>
        )}

        {/* Realistic 3D Book Spine Crease & Gloss Sheen */}
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 via-white/25 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 left-2.5 w-px bg-black/25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15 pointer-events-none" />
      </div>
    </div>
  );
};
