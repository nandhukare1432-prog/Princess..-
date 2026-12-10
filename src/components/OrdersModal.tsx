import {useEffect} from 'react';
import {X, PackageCheck, RotateCcw, MapPin} from 'lucide-react';
import {Order} from '../types';
import {formatINR} from '../data/products';

interface OrdersModalProps {
  isOpen: boolean;
  orders: Order[];
  onClose: () => void;
  onReorder: (order: Order) => void;
  onCancelOrder: (orderId: string) => void;
}

const PROGRESS_STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered'] as const;

export function OrdersModal({
  isOpen,
  orders,
  onClose,
  onReorder,
  onCancelOrder,
}: OrdersModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-3xl sm:rounded-2xl shadow-2xl border border-slate-200 max-h-[100dvh] sm:max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h2 id="orders-modal-title" className="font-display text-lg font-bold text-[#0F172A]">
              My Orders
            </h2>
            <p className="text-xs text-slate-500">Track shipments, inspect receipts, or reorder items</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {orders.length === 0 ? (
            <div className="py-14 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <PackageCheck className="w-6 h-6" />
              </div>
              <p className="font-display text-base font-semibold text-[#0F172A]">No orders placed yet</p>
              <p className="text-sm text-slate-500 mt-1">
                Items you purchase through checkout will appear here with tracking details.
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const stepIdx = PROGRESS_STEPS.indexOf(
                order.status === 'Cancelled' ? 'Confirmed' : order.status,
              );
              return (
                <article
                  key={order.id}
                  className="border border-slate-200 rounded-xl p-5 space-y-4 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono font-semibold text-[#0F172A]">{order.id}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span
                          className={`font-semibold text-xs ${
                            order.status === 'Cancelled' ? 'text-rose-600' : 'text-emerald-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Placed {order.createdAt} <span aria-hidden="true">·</span>{' '}
                        {order.status === 'Cancelled'
                          ? 'Order cancelled'
                          : `Arriving by ${order.estimatedDelivery}`}
                      </p>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="font-display font-bold text-base text-[#0F172A]">
                        {formatINR(order.total)}
                      </p>
                      <p className="text-xs text-slate-500 uppercase">{order.paymentMethod}</p>
                    </div>
                  </div>

                  {/* Stepper Timeline (when active) */}
                  {order.status !== 'Cancelled' && (
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {PROGRESS_STEPS.map((label, idx) => {
                        const completed = idx <= stepIdx;
                        return (
                          <div key={label} className="space-y-1.5">
                            <div
                              className={`h-1.5 rounded-full ${
                                completed ? 'bg-[#1D5FD6]' : 'bg-slate-200'
                              }`}
                            />
                            <p
                              className={`text-[11px] font-medium ${
                                completed ? 'text-[#0F172A]' : 'text-slate-400'
                              }`}
                            >
                              {label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Line Items */}
                  <div className="divide-y divide-slate-100">
                    {order.items.map((item) => (
                      <div key={item.key} className="py-2 flex items-center justify-between gap-4 text-sm">
                        <div className="min-w-0">
                          <p className="font-medium text-[#0F172A] truncate">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            {item.color.name} · {item.size} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold text-[#0F172A] tabular-nums shrink-0">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Shipping & Actions */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-400" />
                      <span>
                        {order.address.fullName}, {order.address.street}, {order.address.city} —{' '}
                        {order.address.pincode}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {order.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => onCancelOrder(order.id)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-rose-600 hover:border-rose-200"
                        >
                          Cancel Order
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onReorder(order)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1D5FD6] text-white text-xs font-semibold transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
