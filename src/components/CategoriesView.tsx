import {
  Shirt,
  Footprints,
  Smartphone,
  Laptop,
  Home as HomeIcon,
  Apple,
  Plane,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import {Category, Product, ServiceHub} from '../types';

interface CategoriesViewProps {
  products: Product[];
  onSelectCategory: (cat: Category) => void;
  onSelectHub: (hub: ServiceHub) => void;
}

const DEPARTMENT_CARDS: Array<{
  title: string;
  subtitle: string;
  category?: Category;
  hub?: ServiceHub;
  icon: typeof Shirt;
  accent: string;
}> = [
  {
    title: 'Fashion & Clothes',
    subtitle: 'Overshirts, knit polos, hoodies & essentials',
    category: 'Clothes',
    icon: Shirt,
    accent: 'bg-blue-50 text-[#2874F0]',
  },
  {
    title: 'Shoes & Footwear',
    subtitle: 'Velocity runners, court sneakers & trail boots',
    category: 'Shoes',
    icon: Footprints,
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    title: 'Mobiles & 5G',
    subtitle: 'Flagship AMOLED phones & fast chargers',
    category: 'Mobiles',
    icon: Smartphone,
    accent: 'bg-indigo-50 text-indigo-700',
  },
  {
    title: 'Electronics & Audio',
    subtitle: 'ANC wireless headphones & titanium smartwatches',
    category: 'Electronics',
    icon: Laptop,
    accent: 'bg-slate-100 text-slate-800',
  },
  {
    title: 'Home & Appliances',
    subtitle: 'Toughened glass gas stoves & kitchen gear',
    category: 'Home',
    icon: HomeIcon,
    accent: 'bg-orange-50 text-[#EA580C]',
  },
  {
    title: 'Grocery & Fresh',
    subtitle: 'Cold-pressed oils, aged basmati & pantry packs',
    category: 'Grocery',
    icon: Apple,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'Value 365 Deals',
    subtitle: 'Everyday maximum-discount value essentials',
    hub: 'value365',
    icon: Sparkles,
    accent: 'bg-yellow-50 text-amber-700',
  },
  {
    title: 'Travel & Luggage',
    subtitle: 'Cabin polycarbonate trolleys & travel boots',
    hub: 'travel',
    icon: Plane,
    accent: 'bg-sky-50 text-sky-700',
  },
];

export function CategoriesView({products, onSelectCategory, onSelectHub}: CategoriesViewProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">All Categories</h1>
        <p className="text-sm text-slate-500 mt-1">
          Browse departments across fashion, footwear, electronics, appliances, and daily essentials
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DEPARTMENT_CARDS.map((card) => {
          const Icon = card.icon;
          const count = card.category
            ? products.filter((p) => p.category === card.category).length
            : products.filter((p) => card.hub && p.hubs.includes(card.hub)).length;

          return (
            <button
              key={card.title}
              type="button"
              onClick={() => {
                if (card.category) {
                  onSelectCategory(card.category);
                } else if (card.hub) {
                  onSelectHub(card.hub);
                }
              }}
              className="bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-[#2874F0] hover:shadow-md transition-all flex items-start justify-between gap-4 group"
            >
              <div className="space-y-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#2874F0] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{card.subtitle}</p>
                  <p className="text-xs font-semibold text-slate-700 mt-2 tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#2874F0] shrink-0 mt-1" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
