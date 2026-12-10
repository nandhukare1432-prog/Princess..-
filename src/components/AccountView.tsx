import {Coins, Heart, MapPin, PackageCheck, RotateCcw} from 'lucide-react';
import {Order, Product, ProductColor} from '../types';
import {formatINR} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface AccountViewProps {
  pincode: string;
  cityLabel: string;
  superCoins: number;
  orders: Order[];
  wishlistProducts: Product[];
  onOpenProduct: (product: Product, color: ProductColor) => void;
  onToggleWishlist: (productId: string) => void;
  onReorder: (order: Order) => void;
  onCancelOrder: (orderId: string) => void;
}

const PROGRESS_STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered'] as const;

export function AccountView({
  pincode,
  cityLabel,
  superCoins,
  orders,
  wishlistProducts,
  onOpenProduct,
  onToggleWishlist,
  onReorder,
  onCancelOrder,
}: AccountViewProps) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Account Summary Strip */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2874F0]">
            FlipMart Plus Member
          </p>
          <h1 className="font-display text-2xl font-bold text-[#0F172A] mt-0.5">My Account &amp; Orders</h1>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            Default Pincode: <span className="font-mono font-semibold text-[#0F172A]">{pincode}</span> ({cityLabel})
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 shrink-0">
          <Coins className="w-5 h-5 text-amber-600" />
          <div>
            <p className="text-xs text-amber-900 font-medium">SuperCoins Balance</p>
            <p className="font-display text-lg font-bold text-[#0F172A] tabular-nums">{superCoins} Coins</p>
          </div>
        </div>
      </div>

      {/* Saved Wishlist Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0F172A] flex items-center gap-2">
            <Heart className="w-4.5 h-4.5 text-rose-600 fill-rose-600" />
            <span>Saved Wishlist ({wishlistProducts.length})</span>
          </h2>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-500">
            Tap the heart icon on any product to save it here for quick comparison.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlistProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(item, item.colors[0])}
                  className="w-20 h-16 rounded-lg overflow-hidden bg-[#F1F5F9] shrink-0"
                >
                  <ProductVisual
                    name={item.name}
                    imageUrl={item.imageUrl}
                    svgArtwork={item.svgArtwork}
                    activeColor={item.colors[0]}
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(item, item.colors[0])}
                    className="text-left text-sm font-semibold text-[#0F172A] truncate block w-full hover:text-[#2874F0]"
                  >
                    {item.name}
                  </button>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5 tabular-nums">
                    {formatINR(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(item.id)}
                    className="text-xs text-rose-600 hover:underline mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order History */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#0F172A] flex items-center gap-2">
          <PackageCheck className="w-5 h-5 text-[#2874F0]" />
          <span>My Orders ({orders.length})</span>
        </h2>

        {orders.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <p className="font-display font-semibold text-base text-[#0F172A]">No orders placed yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Add items to your cart and place an order to track shipment progress here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const stepIdx = PROGRESS_STEPS.indexOf(
                order.status === 'Cancelled' ? 'Confirmed' : order.status,
              );
              return (
                <article
                  key={order.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono font-semibold text-[#0F172A]">{order.id}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span
                          className={`text-xs font-semibold ${
                            order.status === 'Cancelled' ? 'text-rose-600' : 'text-emerald-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Placed {order.createdAt} ·{' '}
                        {order.status === 'Cancelled'
                          ? 'Cancelled'
                          : `Delivery by ${order.estimatedDelivery}`}
                      </p>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="font-display font-bold text-base text-[#0F172A]">
                        {formatINR(order.total)}
                      </p>
                      <p className="text-xs text-slate-500 uppercase">{order.paymentMethod}</p>
                    </div>
                  </div>

                  {order.status !== 'Cancelled' && (
                    <div className="grid grid-cols-4 gap-2">
                      {PROGRESS_STEPS.map((label, idx) => (
                        <div key={label} className="space-y-1">
                          <div
                            className={`h-1.5 rounded-full ${
                              idx <= stepIdx ? 'bg-[#2874F0]' : 'bg-slate-200'
                            }`}
                          />
                          <p
                            className={`text-[11px] font-medium ${
                              idx <= stepIdx ? 'text-[#0F172A]' : 'text-slate-400'
                            }`}
                          >
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="divide-y divide-slate-100">
                    {order.items.map((item) => (
                      <div key={item.key} className="py-2 flex items-center justify-between gap-3 text-sm">
                        <div className="min-w-0">
                          <p className="font-medium text-[#0F172A] truncate">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            {item.color.name} · {item.size} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold tabular-nums shrink-0">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Deliver to: {order.address.fullName}, {order.address.city} — {order.address.pincode}
                    </span>
                    <div className="flex items-center gap-2">
                      {order.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => onCancelOrder(order.id)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-rose-600"
                        >
                          Cancel Order
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onReorder(order)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2874F0] hover:bg-[#1D5FD6] text-white text-xs font-semibold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
