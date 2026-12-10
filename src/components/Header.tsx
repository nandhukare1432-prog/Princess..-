import {useState} from 'react';
import {ShoppingBag, X, Menu} from 'lucide-react';
import {Category} from '../types';

interface HeaderProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  onOpenCart: () => void;
  onOpenOrders: () => void;
  cartCount: number;
}

const NAV_CATEGORIES: Array<{label: string; category: Category}> = [
  {label: 'Shop All', category: 'All'},
  {label: 'Clothes', category: 'Clothes'},
  {label: 'Shoes', category: 'Shoes'},
  {label: 'Electronics', category: 'Electronics'},
];

export function Header({
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenOrders,
  cartCount,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: Category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      {bannerVisible && (
        <div className="bg-[#0F172A] text-slate-200 text-xs h-9 px-4 flex items-center justify-center relative">
          <p className="truncate pr-8 text-center">
            Free Express Delivery on orders above ₹999 <span aria-hidden="true">·</span> Cash on Delivery available <span aria-hidden="true">·</span> Code FLIP10 for 10% off
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-slate-400 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('All');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="font-display text-xl font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
          >
            FlipMart
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_CATEGORIES.map((item) => {
              const isActive = activeCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleNavClick(item.category)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0] ${
                    isActive
                      ? 'text-[#1D5FD6] border-[#1D5FD6] font-semibold'
                      : 'text-slate-600 border-transparent hover:text-[#0F172A] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenOrders}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-600 hover:text-[#0F172A] hover:border-slate-300 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
            >
              My Orders
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2.5 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#1D5FD6] hover:bg-[#164BB0] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Bag</span>
              <span className="tabular-nums font-mono text-xs bg-white/20 px-1.5 py-0.5 rounded">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Clean mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
            {NAV_CATEGORIES.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => handleNavClick(item.category)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
                  activeCategory === item.category
                    ? 'bg-[#2874F0]/10 text-[#1D5FD6] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrders();
              }}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[44px]"
            >
              My Orders
            </button>
          </div>
        )}
      </header>
    </>
  );
}
