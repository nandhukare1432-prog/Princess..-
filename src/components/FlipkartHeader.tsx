import {useState} from 'react';
import {
  MapPin,
  Search,
  X,
  ShoppingBag,
  Plane,
  ShoppingBasket,
  Sparkles,
  Shirt,
  Footprints,
  Smartphone,
  Laptop,
  Home as HomeIcon,
  Apple,
  ChevronRight,
  Coins,
  SlidersHorizontal,
} from 'lucide-react';
import {Category, ServiceHub} from '../types';

interface FlipkartHeaderProps {
  activeHub: ServiceHub;
  onSelectHub: (hub: ServiceHub) => void;
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  pincode: string;
  cityLabel: string;
  onUpdateLocation: (pincode: string, cityLabel: string) => void;
  superCoins: number;
  onOpenFiltersModal: () => void;
}

const SERVICE_HUBS: Array<{
  id: ServiceHub;
  label: string;
  icon: typeof ShoppingBag;
}> = [
  {id: 'flipkart', label: 'Flipkart', icon: ShoppingBag},
  {id: 'value365', label: 'Value 365', icon: Sparkles},
  {id: 'travel', label: 'Travel', icon: Plane},
  {id: 'grocery', label: 'Grocery', icon: ShoppingBasket},
];

const CATEGORY_STRIP: Array<{
  label: string;
  category: Category;
  icon: typeof ShoppingBag;
}> = [
  {label: 'For You', category: 'All', icon: ShoppingBag},
  {label: 'Fashion', category: 'Clothes', icon: Shirt},
  {label: 'Shoes', category: 'Shoes', icon: Footprints},
  {label: 'Mobiles', category: 'Mobiles', icon: Smartphone},
  {label: 'Electronics', category: 'Electronics', icon: Laptop},
  {label: 'Home', category: 'Home', icon: HomeIcon},
  {label: 'Grocery', category: 'Grocery', icon: Apple},
];

export function FlipkartHeader({
  activeHub,
  onSelectHub,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  pincode,
  cityLabel,
  onUpdateLocation,
  superCoins,
  onOpenFiltersModal,
}: FlipkartHeaderProps) {
  const [editingLocation, setEditingLocation] = useState(false);
  const [pinDraft, setPinDraft] = useState(pincode);
  const [cityDraft, setCityDraft] = useState(cityLabel);
  const [pinError, setPinError] = useState('');

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(pinDraft.trim())) {
      setPinError('Enter a valid 6-digit pincode');
      return;
    }
    setPinError('');
    onUpdateLocation(pinDraft.trim(), cityDraft.trim() || 'Add address');
    setEditingLocation(false);
  };

  return (
    <>
      {/* Top Scrollable Saffron Service Header */}
      <div className="bg-gradient-to-b from-[#FF5400] via-[#FF6800] to-[#FF7B14] text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 pb-2 space-y-2.5">
          {/* 4 Service Switcher Tiles */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3" role="tablist" aria-label="FlipMart Services">
            {SERVICE_HUBS.map((hub) => {
              const Icon = hub.icon;
              const isActive = activeHub === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectHub(hub.id)}
                  className={`min-h-[48px] rounded-xl px-2 py-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#FACC15] text-[#0F172A] shadow-sm font-bold'
                      : 'bg-white/95 hover:bg-white text-[#0F172A] font-semibold'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#1D4ED8]' : hub.id === 'grocery' ? 'text-emerald-700' : 'text-[#EA580C]'
                    }`}
                  />
                  <span className="text-[11px] sm:text-xs whitespace-nowrap truncate">{hub.label}</span>
                </button>
              );
            })}
          </div>

          {/* Delivery Pincode & SuperCoins Bar */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setPinDraft(pincode);
                setCityDraft(cityLabel === 'Add address' ? '' : cityLabel);
                setEditingLocation(true);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg bg-black/20 hover:bg-black/30 text-xs text-white transition-colors min-w-0"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-200" />
              <span className="font-mono font-semibold tabular-nums shrink-0">{pincode}</span>
              <span className="truncate text-white/90">{cityLabel}</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/75" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/20 text-xs font-semibold tabular-nums shrink-0">
              <Coins className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>{superCoins}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Sticky Search Bar (56px height -> respects <=15% sticky budget with Bottom Nav) */}
      <div className="sticky top-0 z-30 bg-[#FF7B14] border-b border-orange-600/30 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search for products, brands and more"
                aria-label="Search for products, brands and more"
                className="w-full h-10 pl-10 pr-9 rounded-xl bg-white text-sm text-[#0F172A] placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenFiltersModal}
              aria-label="Open price and sort filters"
              className="h-10 w-10 sm:w-auto sm:px-3.5 rounded-xl bg-white/20 hover:bg-white/30 text-white flex items-center justify-center gap-1.5 text-xs font-semibold shrink-0 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filter &amp; Sort</span>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Category Icon Strip */}
      <div className="bg-gradient-to-b from-[#FF7B14] to-[#FF6A00] text-white border-b border-orange-600/20">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <div
            className="flex items-center justify-between sm:justify-start sm:gap-6 overflow-x-auto no-scrollbar py-1.5"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORY_STRIP.map((item) => {
              const Icon = item.icon;
              const isActive = activeCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(item.category)}
                  className={`flex flex-col items-center justify-center px-3 py-1.5 min-w-[68px] min-h-[52px] border-b-2 transition-colors shrink-0 ${
                    isActive
                      ? 'border-white text-white font-semibold'
                      : 'border-transparent text-white/85 hover:text-white'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center mb-1 ${
                      isActive ? 'bg-white text-[#FF5400]' : 'bg-white/15 text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Delivery Pincode Modal */}
      {editingLocation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Update delivery pincode"
          onClick={() => setEditingLocation(false)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-2xl p-5 shadow-2xl border border-slate-200 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#0F172A]">Delivery Location</h2>
              <button
                type="button"
                onClick={() => setEditingLocation(false)}
                aria-label="Close location modal"
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveLocation} className="space-y-3">
              <div>
                <label htmlFor="loc-pin" className="block text-xs font-medium text-slate-700 mb-1">
                  6-Digit Pincode
                </label>
                <input
                  id="loc-pin"
                  type="text"
                  maxLength={6}
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, ''))}
                  placeholder="531031"
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm font-mono tabular-nums focus:outline-none focus:border-[#2874F0]"
                />
              </div>
              <div>
                <label htmlFor="loc-city" className="block text-xs font-medium text-slate-700 mb-1">
                  Area / City Label
                </label>
                <input
                  id="loc-city"
                  type="text"
                  value={cityDraft}
                  onChange={(e) => setCityDraft(e.target.value)}
                  placeholder="e.g. Visakhapatnam, AP"
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#2874F0]"
                />
              </div>
              {pinError && <p className="text-xs text-rose-600">{pinError}</p>}
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#2874F0] hover:bg-[#1D5FD6] text-white text-sm font-semibold transition-colors"
              >
                Update Delivery Pincode
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
