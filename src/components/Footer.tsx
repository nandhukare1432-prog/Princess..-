import {Category} from '../types';

interface FooterProps {
  onSelectCategory: (cat: Category) => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenCart: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenWishlist,
  onOpenOrders,
  onOpenCart,
}: FooterProps) {
  const jumpToCategory = (cat: Category) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <span className="font-display text-xl font-bold text-white tracking-tight">FlipMart</span>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Curated destination for tailored clothing, performance footwear, and precision personal electronics with transparent pricing and express delivery.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Departments</p>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('All')}
                  className="hover:text-white transition-colors"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Clothes')}
                  className="hover:text-white transition-colors"
                >
                  Clothes &amp; Outerwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Shoes')}
                  className="hover:text-white transition-colors"
                >
                  Shoes &amp; Footwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('Electronics')}
                  className="hover:text-white transition-colors"
                >
                  Electronics &amp; Audio
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Account &amp; Bag</p>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={onOpenOrders} className="hover:text-white transition-colors">
                  Track My Orders
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenWishlist} className="hover:text-white transition-colors">
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCart} className="hover:text-white transition-colors">
                  Shopping Bag &amp; Checkout
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FlipMart Retail. All prices inclusive of GST.</p>
          <p>Promo codes available at checkout: FLIP10 · WELCOME200</p>
        </div>
      </div>
    </footer>
  );
}
