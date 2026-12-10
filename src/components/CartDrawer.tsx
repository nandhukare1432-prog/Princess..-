import {useEffect, useState} from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Tag,
  Banknote,
  Smartphone,
  CreditCard,
} from 'lucide-react';
import {CartItem, Order, PaymentMethod, ShippingAddress} from '../types';
import {formatINR, PROMO_CODES} from '../data/products';
import {ProductVisual} from './ProductVisual';

export type DrawerStep = 'cart' | 'checkout' | 'confirmed';

interface CartDrawerProps {
  isOpen: boolean;
  step: DrawerStep;
  onStepChange: (step: DrawerStep) => void;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (payload: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
    couponCode?: string;
    subtotal: number;
    discount: number;
    deliveryFee: number;
    total: number;
  }) => Order;
  onViewOrders: () => void;
}

const FREE_DELIVERY_THRESHOLD = 999;
const STANDARD_DELIVERY_FEE = 79;

export function CartDrawer({
  isOpen,
  step,
  onStepChange,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onViewOrders,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState<{ok: boolean; text: string} | null>(null);

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);

  let discount = 0;
  if (appliedCoupon && PROMO_CODES[appliedCoupon]) {
    const promo = PROMO_CODES[appliedCoupon];
    discount =
      promo.type === 'percent' ? Math.round((subtotal * promo.value) / 100) : Math.min(promo.value, subtotal);
  }

  const deliveryFee = subtotal === 0 || subtotal - discount >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const totalSavings = Math.max(0, mrpTotal - subtotal) + discount;

  const hasNonCodItem = items.some((item) => item.category === 'Electronics' && item.price > 25000);

  const handleApplyCoupon = (codeRaw?: string) => {
    const code = (codeRaw ?? couponInput).trim().toUpperCase();
    if (!code) {
      setCouponMessage({ok: false, text: 'Enter a promo code.'});
      return;
    }
    const promo = PROMO_CODES[code];
    if (!promo) {
      setCouponMessage({ok: false, text: 'Invalid code. Try FLIP10 or WELCOME200.'});
      return;
    }
    setAppliedCoupon(code);
    setCouponInput(code);
    setCouponMessage({ok: true, text: `Applied ${code}: ${promo.label}`});
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponMessage(null);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName.trim()) {
      setFormError('Enter your full name for delivery.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(address.phone.trim())) {
      setFormError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (!address.street.trim() || !address.city.trim()) {
      setFormError('Enter your complete street address and city.');
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(address.pincode.trim())) {
      setFormError('Enter a valid 6-digit delivery pincode.');
      return;
    }

    setFormError('');
    const order = onPlaceOrder({
      address: {
        fullName: address.fullName.trim(),
        phone: address.phone.trim(),
        street: address.street.trim(),
        city: address.city.trim(),
        pincode: address.pincode.trim(),
      },
      paymentMethod: hasNonCodItem && paymentMethod === 'cod' ? 'upi' : paymentMethod,
      couponCode: appliedCoupon ?? undefined,
      subtotal,
      discount,
      deliveryFee,
      total,
    });
    setConfirmedOrder(order);
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponMessage(null);
    onStepChange('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 sm:px-6 h-16 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => onStepChange('cart')}
                aria-label="Back to shopping bag"
                className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              {step === 'cart' && `Your Bag (${items.reduce((acc, i) => acc + i.quantity, 0)})`}
              {step === 'checkout' && 'Checkout & Delivery'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold text-base text-emerald-950">
                    Order {confirmedOrder.id} Confirmed — Preparing Shipment
                  </p>
                  <p className="text-sm text-emerald-800 mt-1">
                    Estimated delivery by <span className="font-semibold">{confirmedOrder.estimatedDelivery}</span> to{' '}
                    {confirmedOrder.address.city} ({confirmedOrder.address.pincode}).
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Receipt Summary
                </h3>
                <div className="divide-y divide-slate-100">
                  {confirmedOrder.items.map((item) => (
                    <div key={item.key} className="py-2.5 flex items-center justify-between gap-3 text-sm">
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
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm font-bold text-[#0F172A] tabular-nums">
                  <span>
                    Total ({confirmedOrder.paymentMethod === 'cod' ? 'Pay on Delivery' : 'Paid'})
                  </span>
                  <span>{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewOrders();
                  }}
                  className="h-11 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-[#0F172A]"
                >
                  Track in My Orders
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 rounded-lg bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-display text-lg font-semibold text-[#0F172A]">Your bag is empty</p>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">
                Explore tailored clothes, running footwear, and audio electronics to add items to your bag.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold"
              >
                Browse Products
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-6">
              {/* Free Delivery Indicator */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700">
                {subtotal - discount >= FREE_DELIVERY_THRESHOLD ? (
                  <p className="font-medium text-emerald-700">
                    Your order qualifies for free express delivery.
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="font-semibold text-[#0F172A] tabular-nums">
                      {formatINR(FREE_DELIVERY_THRESHOLD - (subtotal - discount))}
                    </span>{' '}
                    more for free express delivery.
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-slate-200">
                {items.map((item) => (
                  <div key={item.key} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-24 h-20 rounded-lg overflow-hidden bg-[#F1F5F9] border border-slate-200 shrink-0">
                      <ProductVisual
                        name={item.name}
                        imageUrl={item.imageUrl}
                        svgArtwork={item.svgArtwork}
                        activeColor={item.color}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#0F172A] truncate">{item.name}</p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-slate-400 hover:text-rose-600 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.color.name} <span aria-hidden="true">·</span> {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#0F172A]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#0F172A]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <p className="text-sm font-bold text-[#0F172A]">
                            {formatINR(item.price * item.quantity)}
                          </p>
                          {item.mrp > item.price && (
                            <p className="text-[11px] text-slate-400 line-through">
                              {formatINR(item.mrp * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Box */}
              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F172A] inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#1D5FD6]" />
                    Promo Code
                  </span>
                  {!appliedCoupon && (
                    <div className="flex items-center gap-2 text-slate-500">
                      <span>Try:</span>
                      <button
                        type="button"
                        onClick={() => handleApplyCoupon('FLIP10')}
                        className="font-mono font-semibold text-[#1D5FD6] hover:underline"
                      >
                        FLIP10
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyCoupon('WELCOME200')}
                        className="font-mono font-semibold text-[#1D5FD6] hover:underline"
                      >
                        WELCOME200
                      </button>
                    </div>
                  )}
                </div>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                    <span className="font-semibold text-emerald-800">
                      {appliedCoupon} applied ({formatINR(discount)} saved)
                    </span>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter code (e.g. FLIP10)"
                      aria-label="Promo code"
                      className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono uppercase focus:outline-none focus:border-[#1D5FD6]"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="px-4 h-10 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F172A]"
                    >
                      Apply
                    </button>
                  </div>
                )}

                {couponMessage && !appliedCoupon && (
                  <p className={`text-xs ${couponMessage.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {couponMessage.text}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* Checkout Step */
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Delivery Address
                </h3>

                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={address.fullName}
                    onChange={(e) => setAddress((a) => ({...a, fullName: e.target.value}))}
                    placeholder="e.g. Aarav Kulkarni"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1D5FD6]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-medium text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      maxLength={10}
                      value={address.phone}
                      onChange={(e) =>
                        setAddress((a) => ({...a, phone: e.target.value.replace(/\D/g, '')}))
                      }
                      placeholder="10-digit mobile"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono tabular-nums focus:outline-none focus:border-[#1D5FD6]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-pin" className="block text-xs font-medium text-slate-700 mb-1">
                      Pincode
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      maxLength={6}
                      value={address.pincode}
                      onChange={(e) =>
                        setAddress((a) => ({...a, pincode: e.target.value.replace(/\D/g, '')}))
                      }
                      placeholder="6-digit pincode"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono tabular-nums focus:outline-none focus:border-[#1D5FD6]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-street" className="block text-xs font-medium text-slate-700 mb-1">
                    House / Street / Locality
                  </label>
                  <input
                    id="chk-street"
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress((a) => ({...a, street: e.target.value}))}
                    placeholder="Flat 402, Indiranagar 12th Main"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1D5FD6]"
                  />
                </div>

                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-slate-700 mb-1">
                    City &amp; State
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress((a) => ({...a, city: e.target.value}))}
                    placeholder="Bengaluru, Karnataka"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1D5FD6]"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Payment Method
                </h3>

                <div className="space-y-2">
                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      hasNonCodItem
                        ? 'opacity-50 cursor-not-allowed border-slate-200 bg-slate-50'
                        : paymentMethod === 'cod'
                          ? 'border-[#1D5FD6] bg-[#1D5FD6]/5'
                          : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        disabled={hasNonCodItem}
                        checked={!hasNonCodItem && paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#1D5FD6]"
                      />
                      <Banknote className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">Cash on Delivery (COD)</p>
                        <p className="text-xs text-slate-500">
                          {hasNonCodItem
                            ? 'Unavailable for high-value electronics above ₹25,000'
                            : 'Pay by cash or UPI QR at your doorstep'}
                        </p>
                      </div>
                    </div>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      paymentMethod === 'upi' || (hasNonCodItem && paymentMethod === 'cod')
                        ? 'border-[#1D5FD6] bg-[#1D5FD6]/5'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === 'upi' || (hasNonCodItem && paymentMethod === 'cod')}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-[#1D5FD6]"
                      />
                      <Smartphone className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">UPI Instant Pay</p>
                        <p className="text-xs text-slate-500">GPay, PhonePe, Paytm or any BHIM UPI ID</p>
                      </div>
                    </div>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#1D5FD6] bg-[#1D5FD6]/5'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-[#1D5FD6]"
                      />
                      <CreditCard className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">Credit / Debit Card</p>
                        <p className="text-xs text-slate-500">Visa, Mastercard, RuPay with 256-bit protection</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky Price & Action Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-4 shrink-0">
            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo Discount ({appliedCoupon})</span>
                  <span>−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#0F172A] pt-2 border-t border-slate-200">
                <span>Total Payable</span>
                <span>{formatINR(total)}</span>
              </div>
              {totalSavings > 0 && (
                <p className="text-xs text-emerald-700 font-medium">
                  You save {formatINR(totalSavings)} on this order
                </p>
              )}
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => onStepChange('checkout')}
                className="w-full h-12 rounded-xl bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full h-12 rounded-xl bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold transition-colors"
              >
                Place Order · {formatINR(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
