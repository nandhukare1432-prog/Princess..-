import {useEffect, useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, CreditCard} from 'lucide-react';
import {DEAL_SLIDES, formatINR, getDiscountPercent} from '../data/products';
import {Category, Product, ProductColor} from '../types';
import {ProductVisual} from './ProductVisual';

interface SaleBannerCarouselProps {
  products: Product[];
  onSelectCategory: (cat: Category) => void;
  onOpenProduct: (product: Product, color: ProductColor) => void;
}

export function SaleBannerCarousel({
  products,
  onSelectCategory,
  onOpenProduct,
}: SaleBannerCarouselProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  // Live ticking sale countdown starting at 08h 27m 21s matching screenshot
  const [secondsLeft, setSecondsLeft] = useState(8 * 3600 + 27 * 60 + 21);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 8 * 3600 + 27 * 60 + 21));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const rotator = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % DEAL_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(rotator);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const slide = DEAL_SLIDES[activeSlide];
  const featuredProduct = products.find((p) => p.id === slide.productId) ?? products[0];

  // Quick-pick shelf ("Still looking for these?")
  const stillLookingProducts = products.slice(0, 4);

  return (
    <section className="bg-gradient-to-b from-[#FF6A00] via-[#FF851B] to-[#F8FAFC] pb-4">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 space-y-4">
        {/* BUY BUY 2026 Countdown Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-2 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-[#FACC15] text-[#1D4ED8] font-display font-bold text-xs sm:text-sm leading-none px-3 py-2 rounded-xl shadow-xs border-2 border-white">
              <span className="block tracking-tight">BUY</span>
              <span className="block tracking-tight">BUY</span>
              <span className="block text-[10px] font-mono text-[#0F172A]">2026</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-100">Limited Time Festival Deals</p>
              <p className="font-display text-sm sm:text-base font-bold">Sale ends in</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-12 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-center shadow-xs">
              <span className="block font-mono text-sm sm:text-base font-bold tabular-nums leading-none">
                {hrs}
              </span>
              <span className="text-[10px] text-blue-100">Hrs</span>
            </div>
            <span className="font-bold text-white">:</span>
            <div className="w-12 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-center shadow-xs">
              <span className="block font-mono text-sm sm:text-base font-bold tabular-nums leading-none">
                {mins}
              </span>
              <span className="text-[10px] text-blue-100">Min</span>
            </div>
            <span className="font-bold text-white">:</span>
            <div className="w-12 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-center shadow-xs">
              <span className="block font-mono text-sm sm:text-base font-bold tabular-nums leading-none">
                {secs}
              </span>
              <span className="text-[10px] text-blue-100">Sec</span>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(slide.targetCategory)}
              aria-label="Explore sale deals"
              className="ml-1 w-10 h-10 rounded-full bg-white text-[#0F172A] hover:bg-amber-100 flex items-center justify-center shadow-xs transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Swipeable Hero Carousel Card */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left Offer Banner */}
            <div
              className={`md:col-span-7 bg-gradient-to-br ${slide.gradient} text-white p-5 sm:p-7 flex flex-col justify-between gap-4`}
            >
              <div>
                <span className="inline-block px-2.5 py-1 rounded bg-white text-[#EA580C] text-[10px] font-bold tracking-wider uppercase mb-3">
                  {slide.eyebrow}
                </span>
                <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight leading-tight">
                  {slide.title}
                </h2>
                <p className="font-display text-2xl sm:text-4xl font-bold text-[#FACC15] mt-1">
                  {slide.discountLine}
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-2 max-w-md">{slide.subtitle}</p>
              </div>

              {/* Bank Instant Discount Bar */}
              <div className="bg-white text-[#0F172A] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <CreditCard className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <p className="text-xs font-semibold truncate">{slide.bankOffer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategory(slide.targetCategory)}
                  className="text-xs font-bold text-[#2874F0] hover:underline whitespace-nowrap shrink-0"
                >
                  Shop Now
                </button>
              </div>
            </div>

            {/* Right Featured Product Showcase */}
            {featuredProduct && (
              <div
                onClick={() => onOpenProduct(featuredProduct, featuredProduct.colors[0])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProduct(featuredProduct, featuredProduct.colors[0]);
                  }
                }}
                className="md:col-span-5 bg-[#F1F5F9] p-4 flex flex-col justify-between cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <div className="aspect-[16/10] md:aspect-[4/3] rounded-xl overflow-hidden bg-white border border-slate-200">
                  <ProductVisual
                    name={featuredProduct.name}
                    imageUrl={featuredProduct.imageUrl}
                    svgArtwork={featuredProduct.svgArtwork}
                    activeColor={featuredProduct.colors[0]}
                  />
                </div>
                <div className="pt-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">{featuredProduct.name}</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      <span className="font-bold text-[#0F172A]">{formatINR(featuredProduct.price)}</span>{' '}
                      <span className="line-through">{formatINR(featuredProduct.mrp)}</span>
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 whitespace-nowrap">
                    {getDiscountPercent(featuredProduct.price, featuredProduct.mrp)}% off
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Carousel Controls & Pagination Dots */}
          <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + DEAL_SLIDES.length) % DEAL_SLIDES.length)
              }
              aria-label="Previous offer"
              className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {DEAL_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeSlide ? 'w-6 bg-[#0F172A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % DEAL_SLIDES.length)}
              aria-label="Next offer"
              className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* "Still looking for these?" Quick-Pick Shelf */}
        <div className="rounded-2xl bg-gradient-to-r from-[#FF5E00] to-[#FF8A2B] p-4 sm:p-5 text-white shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base sm:text-lg font-bold">Still looking for these?</h2>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="text-xs font-semibold text-white/95 hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stillLookingProducts.map((item) => {
              const disc = getDiscountPercent(item.price, item.mrp);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenProduct(item, item.colors[0])}
                  className="bg-white rounded-xl p-2.5 text-left text-[#0F172A] hover:shadow-md transition-all group"
                >
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#F1F5F9] mb-2">
                    <ProductVisual
                      name={item.name}
                      imageUrl={item.imageUrl}
                      svgArtwork={item.svgArtwork}
                      activeColor={item.colors[0]}
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                    {disc > 0 && (
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#1D4ED8] text-white text-[10px] font-bold tabular-nums">
                        {disc}% Off
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold truncate">{item.name}</p>
                  <p className="text-xs font-bold text-[#0F172A] mt-0.5 tabular-nums">
                    From {formatINR(item.price)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
