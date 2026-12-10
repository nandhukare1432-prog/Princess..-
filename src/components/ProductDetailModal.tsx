import {useEffect, useState} from 'react';
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Zap,
  MapPin,
  ShieldCheck,
  RotateCcw,
  Truck,
  Check,
} from 'lucide-react';
import {Product, ProductColor, ProductReview} from '../types';
import {formatINR, getDiscountPercent} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface ProductDetailModalProps {
  product: Product;
  initialColor: ProductColor;
  isWishlisted: boolean;
  customReviews: ProductReview[];
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
  onBuyNow: (product: Product, color: ProductColor, size: string) => void;
  onAddReview: (productId: string, review: ProductReview) => void;
}

export function ProductDetailModal({
  product,
  initialColor,
  isWishlisted,
  customReviews,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onAddReview,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(initialColor);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Pincode Delivery Checker state
  const [pincode, setPincode] = useState('560001');
  const [pincodeResult, setPincodeResult] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const allReviews = [...customReviews, ...product.reviews];
  const discount = getDiscountPercent(product.price, product.mrp);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setPincodeResult({
        valid: false,
        message: 'Enter a valid 6-digit Indian pincode (e.g. 560001 or 400001).',
      });
      return;
    }

    const etaDate = new Date();
    etaDate.setDate(etaDate.getDate() + product.deliveryDays);
    const formattedEta = etaDate.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    setPincodeResult({
      valid: true,
      message: `Express delivery to ${cleaned} by ${formattedEta}${
        product.codEligible ? ' · Cash on Delivery available' : ' · Prepaid / UPI only'
      }`,
    });
  };

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewComment.trim()) {
      setReviewError('Please complete your name, review headline, and feedback.');
      return;
    }
    const newReview: ProductReview = {
      id: `usr-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: 'Dec 2026',
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      verified: true,
    };
    onAddReview(product.id, newReview);
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewError('');
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-5xl sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[100dvh] sm:max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-slate-200 bg-white shrink-0">
          <p className="text-xs font-medium text-slate-500 truncate">
            {product.category} <span aria-hidden="true">/</span> {product.subCategory}{' '}
            <span aria-hidden="true">/</span> <span className="text-[#0F172A]">{product.brand}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Gallery Column */}
            <div className="lg:col-span-6 lg:sticky lg:top-0 space-y-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F1F5F9] border border-slate-200">
                <ProductVisual
                  name={product.name}
                  imageUrl={product.imageUrl}
                  svgArtwork={product.svgArtwork}
                  activeColor={selectedColor}
                />
              </div>

              {/* Service Guarantees Row */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-center">
                  <ShieldCheck className="w-4 h-4 text-[#1D5FD6] mx-auto mb-1" />
                  <p className="text-xs font-semibold text-[#0F172A]">100% Original</p>
                  <p className="text-[11px] text-slate-500">Brand verified</p>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-center">
                  <RotateCcw className="w-4 h-4 text-[#1D5FD6] mx-auto mb-1" />
                  <p className="text-xs font-semibold text-[#0F172A]">7-Day Return</p>
                  <p className="text-[11px] text-slate-500">Free pickup</p>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-center">
                  <Truck className="w-4 h-4 text-[#1D5FD6] mx-auto mb-1" />
                  <p className="text-xs font-semibold text-[#0F172A]">
                    {product.price >= 999 ? 'Free Delivery' : 'Fast Dispatch'}
                  </p>
                  <p className="text-[11px] text-slate-500">Insured transit</p>
                </div>
              </div>
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {product.brand}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                      isWishlisted
                        ? 'border-rose-300 bg-rose-50 text-rose-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                    <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <h2 id="pdp-title" className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
                  {product.name}
                </h2>

                <div className="flex items-center gap-2 mt-2 text-xs text-slate-600 tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    {product.rating.toFixed(1)}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{(product.reviewCount + customReviews.length).toLocaleString('en-IN')} ratings &amp; reviews</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-emerald-700 font-medium">In Stock</span>
                </div>
              </div>

              {/* Price Block */}
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="font-display text-3xl font-bold text-[#0F172A]">
                    {formatINR(product.price)}
                  </span>
                  {discount > 0 && (
                    <>
                      <span className="text-sm text-slate-400 line-through">{formatINR(product.mrp)}</span>
                      <span className="text-sm font-semibold text-emerald-700">{discount}% off</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Inclusive of all taxes · {product.codEligible ? 'Eligible for Cash on Delivery' : 'Prepaid / UPI checkout'}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Color Selector */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Color: <span className="font-normal text-slate-500">{selectedColor.name}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color) => {
                    const active = color.name === selectedColor.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#1D5FD6] bg-[#1D5FD6]/5 text-[#0F172A] font-semibold'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                          style={{backgroundColor: color.hex}}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size / Storage Selector */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  {product.sizeLabel}: <span className="font-normal text-slate-500">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#1D5FD6] bg-[#1D5FD6] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Pincode Check */}
              <div className="pt-2 border-t border-slate-200">
                <form onSubmit={checkPincode} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 6-digit pincode"
                      aria-label="Delivery pincode"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-sm font-mono tabular-nums focus:outline-none focus:border-[#1D5FD6]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                  >
                    Check Delivery
                  </button>
                </form>
                {pincodeResult && (
                  <p
                    className={`text-xs mt-2 font-medium ${
                      pincodeResult.valid ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {pincodeResult.message}
                  </p>
                )}
              </div>

              {/* Primary Buy CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`h-12 px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    addedFeedback
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#0F172A] hover:bg-slate-800 text-white'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onBuyNow(product, selectedColor, selectedSize)}
                  className="h-12 px-5 rounded-xl bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Tabs: Specifications & Customer Reviews */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center gap-6 border-b border-slate-200 mb-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors ${
                      activeTab === 'specs'
                        ? 'border-[#1D5FD6] text-[#1D5FD6]'
                        : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    Highlights &amp; Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors ${
                      activeTab === 'reviews'
                        ? 'border-[#1D5FD6] text-[#1D5FD6]'
                        : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    Customer Reviews ({allReviews.length})
                  </button>
                </div>

                {activeTab === 'specs' ? (
                  <div className="space-y-4">
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      {product.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-3 border-t border-slate-100 text-sm">
                      {product.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col">
                          <dt className="text-xs text-slate-500">{spec.label}</dt>
                          <dd className="font-medium text-[#0F172A]">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-500">Showing verified buyer feedback</p>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm((prev) => !prev)}
                        className="text-xs font-semibold text-[#1D5FD6] hover:underline"
                      >
                        {showReviewForm ? 'Cancel' : 'Write a Review'}
                      </button>
                    </div>

                    {showReviewForm && (
                      <form
                        onSubmit={handleReviewSubmit}
                        className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Your name"
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                          />
                          <select
                            aria-label="Rating"
                            value={reviewRating}
                            onChange={(e) => setReviewRating(Number(e.target.value))}
                            className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                          >
                            <option value={5}>5 Stars — Excellent</option>
                            <option value={4}>4 Stars — Very Good</option>
                            <option value={3}>3 Stars — Good</option>
                            <option value={2}>2 Stars — Fair</option>
                            <option value={1}>1 Star — Poor</option>
                          </select>
                        </div>
                        <input
                          type="text"
                          placeholder="Review headline"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                        <textarea
                          rows={2}
                          placeholder="Share your experience with quality, fit, or performance..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          className="w-full p-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                        {reviewError && <p className="text-xs text-rose-600">{reviewError}</p>}
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-[#1D5FD6] text-white text-xs font-semibold hover:bg-[#164BB0]"
                        >
                          Submit Review
                        </button>
                      </form>
                    )}

                    <div className="space-y-3">
                      {allReviews.map((rev) => (
                        <div key={rev.id} className="pb-3 border-b border-slate-100 last:border-0">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-0.5 font-semibold text-[#0F172A] tabular-nums">
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                {rev.rating}
                              </span>
                              <span className="font-semibold text-[#0F172A]">{rev.title}</span>
                            </div>
                            <span className="text-slate-400">{rev.date}</span>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{rev.comment}</p>
                          <p className="text-xs text-slate-400 mt-1">
                            {rev.author} {rev.verified ? '· Verified Buyer' : ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
