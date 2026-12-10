import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {HERO_IMAGE} from '../data/products';
import {Category} from '../types';

interface HeroProps {
  onExploreCategory: (category: Category) => void;
}

export function Hero({onExploreCategory}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const scrollToCatalog = (category: Category) => {
    onExploreCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-3">
                Season Edit <span aria-hidden="true">·</span> Clothes, Shoes &amp; Electronics
              </p>

              <h1 className="font-display font-bold text-[#0F172A] tracking-tight leading-[1.1] text-balance text-[clamp(2rem,3.6vw,3.15rem)] mb-4">
                Everyday wardrobe, footwear &amp; flagship tech.
              </h1>

              <p className="text-slate-600 text-base leading-relaxed max-w-md mb-7">
                Curated essentials across tailored menswear, performance running footwear, and high-precision personal audio—delivered fast with verified protection.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => scrollToCatalog('All')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 text-sm font-medium text-slate-700">
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('Clothes')}
                    className="hover:text-[#1D5FD6] underline underline-offset-4 decoration-slate-300 hover:decoration-[#1D5FD6] transition-colors whitespace-nowrap py-2"
                  >
                    Clothes
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('Shoes')}
                    className="hover:text-[#1D5FD6] underline underline-offset-4 decoration-slate-300 hover:decoration-[#1D5FD6] transition-colors whitespace-nowrap py-2"
                  >
                    Shoes
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog('Electronics')}
                    className="hover:text-[#1D5FD6] underline underline-offset-4 decoration-slate-300 hover:decoration-[#1D5FD6] transition-colors whitespace-nowrap py-2"
                  >
                    Electronics
                  </button>
                </div>
              </div>
            </div>

            {/* Adjacent Proof Strip */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display font-bold text-lg text-[#0F172A] tabular-nums">4.8 / 5</p>
                <p className="text-xs text-slate-500">15,900+ verified ratings</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[#0F172A] tabular-nums">24–48 hrs</p>
                <p className="text-xs text-slate-500">Metro express dispatch</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[#0F172A]">7 Days</p>
                <p className="text-xs text-slate-500">Hassle-free returns</p>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-[#F1F5F9] border border-slate-200 min-h-[260px] lg:min-h-[420px]">
            {!imgError ? (
              <img
                src={HERO_IMAGE}
                alt="Curated FlipMart seasonal showcase with tailored slate jacket, white and cobalt sneakers, matte headphones, and smartphone"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8">
                <p className="font-display text-xl font-semibold text-slate-700">
                  FlipMart Seasonal Edit — Fashion, Footwear &amp; Electronics
                </p>
              </div>
            )}
            <div
              className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/75 via-black/35 to-transparent text-white pointer-events-none"
              aria-hidden="true"
            >
              <p className="text-xs font-medium text-slate-200">
                Featured Assortment <span aria-hidden="true">·</span> Ready for Express Dispatch
              </p>
              <p className="font-display text-lg font-semibold tracking-tight">
                Kora Atelier Outerwear, Velo Runners &amp; Sonic Acoustics Audio
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
