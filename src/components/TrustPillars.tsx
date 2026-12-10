import {ShieldCheck, Truck, RotateCcw} from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: '01. Verified Original Quality',
    description:
      'Every garment, sneaker pair, and electronic device is sourced directly from authorized brand ateliers and inspected before dispatch.',
  },
  {
    icon: Truck,
    title: '02. Fast Pan-India Delivery & COD',
    description:
      'Complimentary express shipping on orders above ₹999, with Cash on Delivery and UPI doorstep QR supported across 19,000+ pincodes.',
  },
  {
    icon: RotateCcw,
    title: '03. 7-Day Hassle-Free Returns',
    description:
      'Changed your mind or need another size? Schedule an instant doorstep pickup with zero restocking deductions.',
  },
];

export function TrustPillars() {
  return (
    <section className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-xl mb-8">
          <p className="text-xs font-medium text-slate-500 mb-1.5">Marketplace Guarantee</p>
          <h2 className="font-display text-2xl font-bold text-[#0F172A] tracking-tight">
            Built for dependable everyday shopping.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#F1F5F9] text-[#1D5FD6] flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-display text-base font-semibold text-[#0F172A]">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
