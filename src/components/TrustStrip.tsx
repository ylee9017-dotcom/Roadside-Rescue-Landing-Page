import React from 'react';
import { Clock, ShieldCheck, DollarSign, Award, Headphones } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustBadges = [
    {
      icon: Headphones,
      title: '24/7 Live Human Dispatch',
      desc: 'Zero automated menus. Direct line to Austin dispatchers.',
    },
    {
      icon: Clock,
      title: '18-Min Avg. Arrival',
      desc: 'GPS fleet positioned along Travis & Williamson corridors.',
    },
    {
      icon: ShieldCheck,
      title: 'TDLR Lic. & $2M Insured',
      desc: 'State licensed (Lic #00649210C) with full cargo coverage.',
    },
    {
      icon: DollarSign,
      title: '100% Upfront Pricing',
      desc: 'Firm quote before driver rolls. No surprise gate fees.',
    },
    {
      icon: Award,
      title: 'Damage-Free Guarantee',
      desc: 'Nylon soft-harness straps. Safe for AWD, EV & exotics.',
    },
  ];

  return (
    <section className="bg-[#11141A] border-y border-white/10 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {trustBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div 
                key={idx}
                className="flex flex-col items-start gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-[#FFB400]/40 transition-colors"
              >
                <div className="w-9 h-9 rounded-md bg-[#FFB400]/10 border border-[#FFB400]/20 flex items-center justify-center text-[#FFB400]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-white tracking-wide">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    {badge.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
