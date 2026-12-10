import {Heart, RotateCcw} from 'lucide-react';
import {Category, PriceRange, Product, ProductColor, ServiceHub, SortOption} from '../types';
import {ProductCard} from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  activeHub: ServiceHub;
  activeCategory: Category;
  searchQuery: string;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  priceRange: PriceRange;
  onPriceRangeChange: (range: PriceRange) => void;
  codOnly: boolean;
  onToggleCodOnly: () => void;
  topRatedOnly: boolean;
  onToggleTopRatedOnly: () => void;
  wishlistOnly: boolean;
  onToggleWishlistOnly: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product, color: ProductColor) => void;
  onQuickAdd: (product: Product, color: ProductColor, size: string) => void;
  onResetFilters: () => void;
}

const HUB_HEADINGS: Record<ServiceHub, string> = {
  flipkart: 'Recommended For You',
  value365: 'Value 365 Top Savers',
  travel: 'Travel & Transit Essentials',
  grocery: 'Grocery & Daily Staples',
};

const PRICE_RANGES: Array<{value: PriceRange; label: string}> = [
  {value: 'all', label: 'All Prices'},
  {value: 'under-3000', label: 'Under ₹3,000'},
  {value: '3000-10000', label: '₹3,000 – ₹10,000'},
  {value: 'above-10000', label: 'Above ₹10,000'},
];

export function CatalogSection({
  products,
  activeHub,
  activeCategory,
  searchQuery,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  codOnly,
  onToggleCodOnly,
  topRatedOnly,
  onToggleTopRatedOnly,
  wishlistOnly,
  onToggleWishlistOnly,
  wishlistIds,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
  onResetFilters,
}: CatalogSectionProps) {
  const hasActiveFilters =
    activeHub !== 'flipkart' ||
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    priceRange !== 'all' ||
    codOnly ||
    topRatedOnly ||
    wishlistOnly;

  const title = wishlistOnly
    ? 'Saved Wishlist'
    : activeCategory !== 'All'
      ? `${activeCategory} Deals`
      : HUB_HEADINGS[activeHub];

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
      {/* Header & Inline Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
        <div>
          <h2 className="font-display text-lg sm:text-2xl font-bold text-[#0F172A] tracking-tight">
            {title}
          </h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {products.length} {products.length === 1 ? 'product' : 'products'} available
            {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="h-9 px-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0 focus:outline-none focus:border-[#2874F0]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Top Rated</option>
          </select>

          <select
            aria-label="Filter by price range"
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value as PriceRange)}
            className="h-9 px-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shrink-0 focus:outline-none focus:border-[#2874F0]"
          >
            {PRICE_RANGES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onToggleTopRatedOnly}
            aria-pressed={topRatedOnly}
            className={`h-9 px-3 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              topRatedOnly
                ? 'bg-[#2874F0]/10 border-[#2874F0] text-[#2874F0]'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            4.7★+
          </button>

          <button
            type="button"
            onClick={onToggleCodOnly}
            aria-pressed={codOnly}
            className={`h-9 px-3 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              codOnly
                ? 'bg-[#2874F0]/10 border-[#2874F0] text-[#2874F0]'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            COD
          </button>

          <button
            type="button"
            onClick={onToggleWishlistOnly}
            aria-pressed={wishlistOnly}
            className={`inline-flex items-center gap-1 h-9 px-3 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              wishlistOnly
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlistOnly ? 'fill-current' : ''}`} />
            <span className="tabular-nums">{wishlistIds.length}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 h-9 px-2.5 text-xs font-semibold text-[#2874F0] hover:underline whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid: 2-col mobile, 3-col tablet, 4-col desktop */}
      {products.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center my-2">
          <p className="font-display text-lg font-bold text-[#0F172A]">No matching items found</p>
          <p className="text-sm text-slate-500 mt-1 mb-4">
            Adjust your search or clear active filters to browse all departments.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2874F0] hover:bg-[#1D5FD6] text-white text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenDetail={onOpenDetail}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}
