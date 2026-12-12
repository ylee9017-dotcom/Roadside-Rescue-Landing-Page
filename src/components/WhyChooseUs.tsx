import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  CheckSquare, 
  Users, 
  BadgeDollarSign, 
  Truck
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const differentiators = [
    {
      icon: Zap,
      title: '18-Minute Response Time Proof',
      proof: 'Verified by GPS telemetry. Units pre-staged at strategic highway interchanges so you aren\'t waiting on the shoulder for hours.',
    },
    {
      icon: Truck,
      title: '100% Damage-Free Soft Straps',
      proof: 'We never hook metal chains to alloy rims or suspension control arms. Heavy-duty nylon 8-point wheel harnesses protect AWD and Tesla/EV drive units.',
    },
    {
      icon: Users,
      title: 'WreckMaster Certified Drivers',
      proof: 'All operators pass state criminal background investigations, randomized drug testing, and rigorous vehicle recovery certification.',
    },
    {
      icon: BadgeDollarSign,
      title: 'Guaranteed Upfront Quotes',
      proof: 'The price you are quoted is the price you pay. Zero undisclosed gate fees, after-hours fees, or credit card processing surcharges.',
    },
    {
      icon: ShieldCheck,
      title: '$2,000,000 Cargo & Liability Coverage',
      proof: 'Your vehicle is fully protected from the moment our technician touches it until it is safely parked at your destination.',
    },
    {
      icon: CheckSquare,
      title: 'Direct Insurance Itemization',
      proof: 'Instant digital invoice sent straight to your smartphone with standard insurance recovery codes for quick reimbursement from AAA, Geico, State Farm, etc.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#0D0F12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-14 space-y-2">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
            <span>●</span> The Apex Difference
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            WHY AUSTIN DRIVERS TRUST US WHEN ACCIDENTS &amp; BREAKDOWNS HAPPEN
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Towing has an unfortunate reputation for hidden fees and damaged cars. We built Apex on the exact opposite principles: speed, respect, and total transparency.
          </p>
        </div>

        {/* 2-Column Split: Grid on Left/Right + Real Fleet Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: 6 Proof Differentiators */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {differentiators.map((diff, idx) => {
              const Icon = diff.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#13171F] border border-white/10 rounded-xl p-6 hover:border-[#FFB400]/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#FFB400]/10 border border-[#FFB400]/25 flex items-center justify-center text-[#FFB400] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2 tracking-wide">
                      {diff.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {diff.proof}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-[#FFB400] font-medium">
                    Verified Apex Standard
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Fleet Photography & Certified Depot Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#141820] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
            <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden bg-slate-900">
              <img
                src="/src/assets/images/fleet_depot_trucks_1797036400905.jpg"
                alt="Apex Roadside commercial flatbed tow trucks lined up at dispatch depot station at sunrise"
                className="w-full h-full object-cover filter brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141820] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="bg-[#0D0F12]/80 backdrop-blur-md px-3 py-1 rounded border border-white/20 font-semibold">
                  Austin Central Depot Hub
                </span>
                <span className="text-[#FFB400] font-heading font-bold">
                  24/7 On-Duty Fleet
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-bold text-2xl text-white tracking-wide">
                  STATE LICENSED &amp; BONDED TOWING FLEET
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Our commercial fleet includes Peterbilt and Freightliner rollbacks, self-loading wheel-lift wreckers, and heavy-duty battery service vehicles equipped with industrial jump packs and tire extraction rigs.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block">TDLR License</span>
                  <strong className="text-white font-mono">#00649210C</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">USDOT Registry</span>
                  <strong className="text-white font-mono">#3184920</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Liability Insurance</span>
                  <strong className="text-emerald-400 font-semibold">$2,000,000 Active</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Certification</span>
                  <strong className="text-[#FFB400] font-semibold">WreckMaster Certified</strong>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
