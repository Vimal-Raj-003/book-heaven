import React from 'react';
import { X, Package, CheckCircle2, Truck } from 'lucide-react';
import { Order } from '../types';

interface MyOrdersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const MyOrdersDrawer: React.FC<MyOrdersDrawerProps> = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="bg-[#0F2544] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-base">My Orders ({orders.length})</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <Package className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700">No orders placed yet</p>
              <p className="text-xs text-slate-500">
                Your Book Heaven orders and live delivery status will appear here.
              </p>
            </div>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-sm text-[#0F2544]">{o.id}</p>
                    <p className="text-[11px] text-slate-500">{o.date}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                      o.status === 'Delivered'
                        ? 'bg-emerald-100 text-emerald-800'
                        : o.status === 'Shipped'
                        ? 'bg-blue-100 text-blue-800'
                        : o.status === 'Packing'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-violet-100 text-violet-800'
                    }`}
                  >
                    {o.status === 'Delivered' ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : o.status === 'Shipped' ? (
                      <Truck className="w-3 h-3" />
                    ) : (
                      <Package className="w-3 h-3" />
                    )}
                    {o.status}
                  </span>
                </div>

                <div className="text-xs text-slate-700 space-y-1 border-t border-slate-200 pt-2">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between gap-2">
                      <span className="truncate">
                        {it.quantity}× {it.title}
                      </span>
                      <span className="font-bold shrink-0">₹{it.price * it.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                  <span className="text-slate-500">{o.paymentMethod}</span>
                  <span className="font-extrabold text-sm text-[#0F2544]">Total: ₹{o.total}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
