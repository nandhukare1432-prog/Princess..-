import {useEffect, useMemo, useState} from 'react';
import {Check, X} from 'lucide-react';
import {
  BottomTab,
  CartItem,
  Category,
  Order,
  PaymentMethod,
  PriceRange,
  Product,
  ProductColor,
  ProductReview,
  ServiceHub,
  ShippingAddress,
  SortOption,
} from './types';
import {PRODUCTS} from './data/products';
import {FlipkartHeader} from './components/FlipkartHeader';
import {SaleBannerCarousel} from './components/SaleBannerCarousel';
import {CatalogSection} from './components/CatalogSection';
import {PlayDealsView} from './components/PlayDealsView';
import {CategoriesView} from './components/CategoriesView';
import {AccountView} from './components/AccountView';
import {BottomNav} from './components/BottomNav';
import {ProductDetailModal} from './components/ProductDetailModal';
import {CartDrawer, DrawerStep} from './components/CartDrawer';
import {TrustPillars} from './components/TrustPillars';

const STORAGE_KEYS = {
  cart: 'flipmart_cart_v1',
  wishlist: 'flipmart_wishlist_v1',
  orders: 'flipmart_orders_v1',
  reviews: 'flipmart_reviews_v1',
  location: 'flipmart_location_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<BottomTab>('home');
  const [activeHub, setActiveHub] = useState<ServiceHub>('flipkart');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [codOnly, setCodOnly] = useState(false);
  const [topRatedOnly, setTopRatedOnly] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const [location, setLocation] = useState<{pincode: string; cityLabel: string}>(() =>
    readStorage(STORAGE_KEYS.location, {pincode: '531031', cityLabel: 'Add address'}),
  );

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, []));
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() =>
    readStorage<Record<string, ProductReview[]>>(STORAGE_KEYS.reviews, {}),
  );

  const [detailState, setDetailState] = useState<{product: Product; color: ProductColor} | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [drawerStep, setDrawerStep] = useState<DrawerStep>('cart');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(customReviews));
    } catch {
      // ignore
    }
  }, [customReviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  // Earn 2 SuperCoins per ₹100 spent on non-cancelled orders
  const superCoins = useMemo(() => {
    return orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((coins, o) => coins + Math.floor(o.total / 100) * 2, 0);
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeHub !== 'flipkart' && !p.hubs.includes(activeHub)) return false;
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (wishlistOnly && !wishlistIds.includes(p.id)) return false;
      if (codOnly && !p.codEligible) return false;
      if (topRatedOnly && p.rating < 4.7) return false;

      if (priceRange === 'under-3000' && p.price >= 3000) return false;
      if (priceRange === '3000-10000' && (p.price < 3000 || p.price > 10000)) return false;
      if (priceRange === 'above-10000' && p.price <= 10000) return false;

      if (q) {
        const haystack = `${p.name} ${p.brand} ${p.category} ${p.subCategory} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating-desc') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [
    activeHub,
    activeCategory,
    searchQuery,
    sortBy,
    priceRange,
    codOnly,
    topRatedOnly,
    wishlistOnly,
    wishlistIds,
  ]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds],
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const addItemToCart = (product: Product, color: ProductColor, size: string) => {
    const key = `${product.id}__${color.name}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? {...item, quantity: Math.min(10, item.quantity + 1)} : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          mrp: product.mrp,
          color,
          size,
          quantity: 1,
          imageUrl: product.imageUrl,
          svgArtwork: product.svgArtwork,
        },
      ];
    });
    showToast(`${product.name} added to cart`);
  };

  const handleBuyNow = (product: Product, color: ProductColor, size: string) => {
    addItemToCart(product, color, size);
    setDetailState(null);
    setDrawerStep('checkout');
    setCartDrawerOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? {...item, quantity: item.quantity + delta} : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (payload: {
    address: ShippingAddress;
    paymentMethod: PaymentMethod;
    couponCode?: string;
    subtotal: number;
    discount: number;
    deliveryFee: number;
    total: number;
  }): Order => {
    const eta = new Date();
    eta.setDate(eta.getDate() + 2);

    const newOrder: Order = {
      id: `#FM-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      estimatedDelivery: eta.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }),
      items: cart,
      subtotal: payload.subtotal,
      discount: payload.discount,
      deliveryFee: payload.deliveryFee,
      total: payload.total,
      couponCode: payload.couponCode,
      paymentMethod: payload.paymentMethod,
      address: payload.address,
      status: 'Confirmed',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleReorder = (order: Order) => {
    setCart((prev) => {
      const next = [...prev];
      order.items.forEach((orderItem) => {
        const idx = next.findIndex((c) => c.key === orderItem.key);
        if (idx >= 0) {
          next[idx] = {...next[idx], quantity: Math.min(10, next[idx].quantity + orderItem.quantity)};
        } else {
          next.push({...orderItem});
        }
      });
      return next;
    });
    setDrawerStep('cart');
    setCartDrawerOpen(true);
    showToast('Order items added to cart');
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? {...order, status: 'Cancelled'} : order)),
    );
    showToast(`Order ${orderId} cancelled`);
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] ?? [])],
    }));
    showToast('Review submitted');
  };

  const handleResetFilters = () => {
    setActiveHub('flipkart');
    setActiveCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setPriceRange('all');
    setCodOnly(false);
    setTopRatedOnly(false);
    setWishlistOnly(false);
  };

  const handleSelectHub = (hub: ServiceHub) => {
    setActiveTab('home');
    setWishlistOnly(false);
    setActiveCategory('All');
    setActiveHub(hub);
  };

  const handleSelectCategory = (cat: Category) => {
    setActiveTab('home');
    setWishlistOnly(false);
    setActiveCategory(cat);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim() && activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] pb-[72px]">
      <FlipkartHeader
        activeHub={activeHub}
        onSelectHub={handleSelectHub}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        pincode={location.pincode}
        cityLabel={location.cityLabel}
        onUpdateLocation={(pincode, cityLabel) => {
          setLocation({pincode, cityLabel});
          showToast(`Delivery set to ${pincode}`);
        }}
        superCoins={superCoins}
        onOpenFiltersModal={() => setFilterSheetOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {!searchQuery.trim() && activeCategory === 'All' && activeHub === 'flipkart' && !wishlistOnly && (
              <SaleBannerCarousel
                products={PRODUCTS}
                onSelectCategory={(cat) => {
                  handleSelectCategory(cat);
                  document.getElementById('catalog')?.scrollIntoView({behavior: 'smooth', block: 'start'});
                }}
                onOpenProduct={(product, color) => setDetailState({product, color})}
              />
            )}

            <CatalogSection
              products={filteredProducts}
              activeHub={activeHub}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              codOnly={codOnly}
              onToggleCodOnly={() => setCodOnly((prev) => !prev)}
              topRatedOnly={topRatedOnly}
              onToggleTopRatedOnly={() => setTopRatedOnly((prev) => !prev)}
              wishlistOnly={wishlistOnly}
              onToggleWishlistOnly={() => setWishlistOnly((prev) => !prev)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onOpenDetail={(product, color) => setDetailState({product, color})}
              onQuickAdd={addItemToCart}
              onResetFilters={handleResetFilters}
            />

            <TrustPillars />
          </>
        )}

        {activeTab === 'play' && (
          <PlayDealsView
            products={PRODUCTS}
            onOpenProduct={(product, color) => setDetailState({product, color})}
            onQuickAdd={addItemToCart}
            onBuyNow={handleBuyNow}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesView
            products={PRODUCTS}
            onSelectCategory={handleSelectCategory}
            onSelectHub={handleSelectHub}
          />
        )}

        {activeTab === 'account' && (
          <AccountView
            pincode={location.pincode}
            cityLabel={location.cityLabel}
            superCoins={superCoins}
            orders={orders}
            wishlistProducts={wishlistProducts}
            onOpenProduct={(product, color) => setDetailState({product, color})}
            onToggleWishlist={handleToggleWishlist}
            onReorder={handleReorder}
            onCancelOrder={handleCancelOrder}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onOpenCart={() => {
          setDrawerStep('cart');
          setCartDrawerOpen(true);
        }}
        cartCount={cartCount}
      />

      {/* Quick Filter & Sort Sheet */}
      {filterSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Filter and Sort Products"
          onClick={() => setFilterSheetOpen(false)}
        >
          <div
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 space-y-5 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">Filter &amp; Sort</h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                aria-label="Close filters"
                className="p-2 text-slate-500 hover:text-[#0F172A] rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="sheet-sort" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Sort By
                </label>
                <select
                  id="sheet-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Customer Rating</option>
                </select>
              </div>

              <div>
                <label htmlFor="sheet-price" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Price Range
                </label>
                <select
                  id="sheet-price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="all">All Prices</option>
                  <option value="under-3000">Under ₹3,000</option>
                  <option value="3000-10000">₹3,000 – ₹10,000</option>
                  <option value="above-10000">Above ₹10,000</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTopRatedOnly((prev) => !prev)}
                  className={`px-4 py-2 rounded-xl border text-xs font-semibold ${
                    topRatedOnly
                      ? 'bg-[#2874F0] border-[#2874F0] text-white'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  4.7★ &amp; Above
                </button>
                <button
                  type="button"
                  onClick={() => setCodOnly((prev) => !prev)}
                  className={`px-4 py-2 rounded-xl border text-xs font-semibold ${
                    codOnly
                      ? 'bg-[#2874F0] border-[#2874F0] text-white'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  Cash on Delivery Only
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  handleResetFilters();
                  setFilterSheetOpen(false);
                }}
                className="h-11 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('home');
                  setFilterSheetOpen(false);
                }}
                className="h-11 rounded-xl bg-[#2874F0] hover:bg-[#1D5FD6] text-white text-sm font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {detailState && (
        <ProductDetailModal
          product={detailState.product}
          initialColor={detailState.color}
          isWishlisted={wishlistIds.includes(detailState.product.id)}
          customReviews={customReviews[detailState.product.id] ?? []}
          onClose={() => setDetailState(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={addItemToCart}
          onBuyNow={handleBuyNow}
          onAddReview={handleAddReview}
        />
      )}

      <CartDrawer
        isOpen={cartDrawerOpen}
        step={drawerStep}
        onStepChange={setDrawerStep}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => setActiveTab('account')}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold shadow-lg border border-slate-700"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
