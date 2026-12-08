import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Book } from '../types';
import { BookCover } from './BookCover';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  books: Book[];
  wishlistIds: string[];
  onToggleWishlist: (bookId: string) => void;
  onQuickAdd: (book: Book) => void;
  onOpenDetail: (book: Book) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  books,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetail,
}) => {
  if (!isOpen) return null;

  const savedBooks = books.filter((b) => wishlistIds.includes(b.id));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="bg-[#0F2544] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <h2 className="font-bold text-base">Saved Books ({savedBooks.length})</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedBooks.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700">No saved books yet</p>
              <p className="text-xs text-slate-500">
                Tap the heart icon on any book to save it for later reading.
              </p>
            </div>
          ) : (
            savedBooks.map((book) => (
              <div
                key={book.id}
                className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200"
              >
                <div
                  onClick={() => {
                    onClose();
                    onOpenDetail(book);
                  }}
                  className="cursor-pointer"
                >
                  <BookCover book={book} size="sm" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => {
                      onClose();
                      onOpenDetail(book);
                    }}
                    className="font-bold text-sm text-slate-900 line-clamp-2 cursor-pointer hover:text-[#0F2544]"
                  >
                    {book.title}
                  </h4>
                  <p className="text-xs text-slate-500">{book.author}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-extrabold text-sm text-[#0F2544]">₹{book.price}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onQuickAdd(book)}
                        className="bg-[#0F2544] hover:bg-[#193A68] text-white font-bold text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" /> Add
                      </button>
                      <button
                        onClick={() => onToggleWishlist(book.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
