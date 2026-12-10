import {Radio, ShoppingBag, Star, Zap} from 'lucide-react';
import {Product, ProductColor} from '../types';
import {formatINR, getDiscountPercent} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface PlayDealsViewProps {
  products: Product[];
  onOpenProduct: (product: Product, color: ProductColor) => void;
  onQuickAdd: (product: Product, color: ProductColor, size: string) => void;
  onBuyNow: (product: Product, color: ProductColor, size: string) => void;
}

export function PlayDealsView({
  products,
  onOpenProduct,
  onQuickAdd,
  onBuyNow,
}: PlayDealsViewProps) {
  const featuredLive = products.find((p) => p.id === 'fm-elec-01') ?? products[0];
  const showcaseDeals = products.slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Play &amp; Live Drops</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Featured studio showcases, audio fiesta specials, and instant drop pricing
          </p>
        </div>
      </div>

      {/* Featured LIVE Audio Fiesta Card (matching LIVE tile from user photo) */}
      {featuredLive && (
        <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] rounded-2xl overflow-hidden text-white border border-slate-800 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-5 aspect-[4/3] bg-slate-900">
              <ProductVisual
                name={featuredLive.name}
                imageUrl={featuredLive.imageUrl}
                svgArtwork={featuredLive.svgArtwork}
                activeColor={featuredLive.colors[0]}
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EF4444] text-white text-[11px] font-bold uppercase tracking-wider">
                <Radio className="w-3.5 h-3.5" />
                <span>LIVE · Audio Fiesta</span>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{featuredLive.name}</h2>
                <p className="text-sm text-slate-300 mt-2 max-w-xl">{featuredLive.description}</p>
              </div>

              <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="font-display text-3xl font-bold text-[#FACC15]">
                  {formatINR(featuredLive.price)}
                </span>
                <span className="text-sm text-slate-400 line-through">{formatINR(featuredLive.mrp)}</span>
                <span className="text-sm font-semibold text-emerald-400">
                  Extra ₹500 Off + {getDiscountPercent(featuredLive.price, featuredLive.mrp)}% Drop
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onBuyNow(featuredLive, featuredLive.colors[0], featuredLive.sizes[0])
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#FACC15] hover:bg-amber-300 text-[#0F172A] text-sm font-bold transition-colors"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProduct(featuredLive, featuredLive.colors[0])}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
                >
                  <span>Inspect Specs</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Curated Showcase Feed */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {showcaseDeals.map((item) => {
          const disc = getDiscountPercent(item.price, item.mrp);
          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div
                onClick={() => onOpenProduct(item, item.colors[0])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProduct(item, item.colors[0]);
                  }
                }}
                className="aspect-[4/3] bg-[#F1F5F9] cursor-pointer relative"
              >
                <ProductVisual
                  name={item.name}
                  imageUrl={item.imageUrl}
                  svgArtwork={item.svgArtwork}
                  activeColor={item.colors[0]}
                />
                {disc > 0 && (
                  <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0F172A]/85 text-white text-xs font-bold tabular-nums">
                    {disc}% Off
                  </span>
                )}
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{item.brand}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F172A] truncate mt-0.5">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="tabular-nums">
                    <span className="font-bold text-base text-[#0F172A]">{formatINR(item.price)}</span>{' '}
                    <span className="text-xs text-slate-400 line-through">{formatINR(item.mrp)}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(item, item.colors[0], item.sizes[0])}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#2874F0] hover:bg-[#1D5FD6] text-white text-xs font-semibold transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
