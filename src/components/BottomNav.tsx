import {Home, PlayCircle, LayoutGrid, User, ShoppingCart} from 'lucide-react';
import {BottomTab} from '../types';

interface BottomNavProps {
  activeTab: BottomTab;
  onSelectTab: (tab: BottomTab) => void;
  onOpenCart: () => void;
  cartCount: number;
}

export function BottomNav({activeTab, onSelectTab, onOpenCart, cartCount}: BottomNavProps) {
  const navItems: Array<{id: BottomTab; label: string; icon: typeof Home}> = [
    {id: 'home', label: 'Home', icon: Home},
    {id: 'play', label: 'Play', icon: PlayCircle},
    {id: 'categories', label: 'Categories', icon: LayoutGrid},
    {id: 'account', label: 'Account', icon: User},
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-5 items-center h-[60px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2874F0] ${
                isActive ? 'text-[#2874F0] font-semibold' : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.75]'}`} />
              <span className="text-[11px] leading-tight tracking-tight">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCart}
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-slate-600 hover:text-[#0F172A] transition-colors relative focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2874F0]"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] leading-tight tracking-tight">Cart</span>
        </button>
      </div>
    </nav>
  );
}
