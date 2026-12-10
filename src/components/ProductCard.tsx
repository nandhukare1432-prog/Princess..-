import {useState} from 'react';
import {Heart, Star, Check, ShoppingBag} from 'lucide-react';
import {Product, ProductColor} from '../types';
import {formatINR, getDiscountPercent} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product, selectedColor: ProductColor) => void;
  onQuickAdd: (product: Product, color: ProductColor, size: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [justAdded, setJustAdded] = useState(false);

  const discount = getDiscountPercent(product.price, product.mrp);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, selectedColor, product.sizes[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div
        onClick={() => onOpenDetail(product, selectedColor)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(product, selectedColor);
          }
        }}
        className="relative aspect-[4/3] bg-[#F1F5F9] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2874F0]"
      >
        <ProductVisual
          name={product.name}
          imageUrl={product.imageUrl}
          svgArtwork={product.svgArtwork}
          activeColor={selectedColor}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          aria-pressed={isWishlisted}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 bg-white/95 border border-slate-200/80 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0] ${
            isWishlisted ? 'text-rose-600' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {product.kicker && (
          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-white/95 text-[#2874F0] text-[10px] font-bold shadow-xs">
            {product.kicker}
          </span>
        )}
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-slate-500 truncate">
            {product.brand} <span aria-hidden="true">·</span> {product.subCategory}
          </p>

          <button
            type="button"
            onClick={() => onOpenDetail(product, selectedColor)}
            className="text-left w-full group/title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874F0] rounded mt-0.5"
          >
            <h3 className="text-sm sm:text-[15px] font-semibold text-[#0F172A] line-clamp-1 group-hover/title:text-[#2874F0] transition-colors">
              {product.name}
            </h3>
          </button>

          <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">
              {product.rating.toFixed(1)}
              <Star className="w-2.5 h-2.5 fill-current" />
            </span>
            <span className="text-slate-500 text-[11px]">
              ({product.reviewCount.toLocaleString('en-IN')})
            </span>
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          {/* Swatches */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" role="group" aria-label={`Color options for ${product.name}`}>
              {product.colors.map((color) => {
                const active = color.name === selectedColor.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                    aria-pressed={active}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      active
                        ? 'ring-2 ring-offset-1 ring-[#2874F0] border-slate-400 scale-105'
                        : 'border-slate-300 hover:scale-105'
                    }`}
                    style={{backgroundColor: color.hex}}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-slate-500 truncate">
              {product.price >= 999 ? 'Free delivery' : 'Fast delivery'}
            </span>
          </div>

          {/* Price + Add CTA */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 tabular-nums min-w-0">
              <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                {formatINR(product.price)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-[11px] text-slate-400 line-through">{formatINR(product.mrp)}</span>
                  <span className="text-[11px] font-bold text-emerald-700">{discount}% off</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[38px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                justAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#2874F0] hover:bg-[#1D5FD6] text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
