import React from 'react';
import { 
  CreditCard, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  HelpCircle,
  Smartphone
} from 'lucide-react';

export const PricingTransparency: React.FC = () => {
  const priceFactors = [
    {
      title: '1. Standard Hookup / Base Dispatch',
      desc: 'Covers the immediate deployment of a certified operator and specialized commercial flatbed to your exact GPS pin.',
    },
    {
      title: '2. Loaded Mileage',
      desc: 'Calculated strictly from where we hook up your vehicle to your chosen drop-off destination (repair shop, home, dealership).',
    },
    {
      title: '3. Vehicle Weight & Classification',
      desc: 'Standard passenger vehicles vs. heavy 4x4 trucks, electric vehicles with heavy battery packs, or exotic low-clearance sports cars.',
    },
    {
      title: '4. Complex Recovery Needs',
      desc: 'Off-road winching from steep embankments, rollover uprighting, or missing/locked keys that require specialized wheel dollies.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#11141B] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-2">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
            <span>●</span> Clear Pricing Policy
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            HONEST UPFRONT RATES. ZERO ROADSIDE SURPRISES.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Predatory towing companies lure drivers with a fake $49 teaser rate, then add $200 in surprise fees at drop-off. We provide an exact, guaranteed quote before our truck rolls.
          </p>
        </div>

        {/* 2-Column: Price Factors on Left + Payments & Insurance on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: What Affects Your Rate */}
          <div className="lg:col-span-7 bg-[#141820] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-heading font-bold text-2xl text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#FFB400]" />
                <span>WHAT DETERMINES YOUR EXACT TOWING QUOTE</span>
              </h3>

              <div className="space-y-5">
                {priceFactors.map((factor, idx) => (
                  <div key={idx} className="pb-4 border-b border-white/5 last:border-b-0">
                    <h4 className="font-heading font-bold text-base text-white mb-1">
                      {factor.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {factor.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-lg flex items-center gap-3 text-xs text-emerald-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                <strong>Our Price Lock Guarantee:</strong> Your quoted phone or digital estimate is locked. If conditions match what you described, you never pay a penny more.
              </span>
            </div>
          </div>

          {/* Right: Payment Methods & 100% Insurance Reimbursement */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Accepted Payments Card */}
            <div className="bg-[#141820] border border-white/10 rounded-xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-white font-heading font-bold text-lg mb-4">
                <CreditCard className="w-5 h-5 text-[#FFB400]" />
                <span>ACCEPTED PAYMENT METHODS</span>
              </div>

              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                All drivers carry secure mobile encrypted card readers. Pay conveniently on the shoulder with zero cash requirement:
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-200">
                <div className="p-2.5 bg-[#0D0F12] border border-white/10 rounded flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFB400]" />
                  <span>Visa / Mastercard</span>
                </div>
                <div className="p-2.5 bg-[#0D0F12] border border-white/10 rounded flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFB400]" />
                  <span>American Express</span>
                </div>
                <div className="p-2.5 bg-[#0D0F12] border border-white/10 rounded flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFB400]" />
                  <span>Apple Pay &amp; Google Pay</span>
                </div>
                <div className="p-2.5 bg-[#0D0F12] border border-white/10 rounded flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFB400]" />
                  <span>Commercial Fleet Cards</span>
                </div>
              </div>
            </div>

            {/* Insurance Reimbursement Card */}
            <div className="bg-[#141820] border border-white/10 rounded-xl p-6 shadow-xl flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-white font-heading font-bold text-lg mb-3">
                  <FileText className="w-5 h-5 text-[#FFB400]" />
                  <span>1-CLICK INSURANCE REIMBURSEMENT</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Do you have roadside assistance on your auto policy or credit card? Most Austin drivers get 100% of their tow reimbursed:
                </p>

                <ol className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="font-heading font-bold text-[#FFB400]">1.</span>
                    <span>We send an itemized PDF invoice with all TDLR and vehicle mileage codes straight to your email and phone via SMS.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-heading font-bold text-[#FFB400]">2.</span>
                    <span>Submit the invoice via your insurer's mobile app (Geico, State Farm, Progressive, AAA, USAA, Allstate).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-heading font-bold text-[#FFB400]">3.</span>
                    <span>Your insurance pays you back via direct deposit or check.</span>
                  </li>
                </ol>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Compatible with all national auto insurers and motor clubs.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
