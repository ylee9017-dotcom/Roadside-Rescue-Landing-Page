import React from 'react';
import { Phone, MessageSquare, ArrowDown, ShieldAlert } from 'lucide-react';
import { trackCallClick } from '../utils/tracking';

interface FinalCTAProps {
  phoneDisplay: string;
  phoneRaw: string;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ phoneDisplay, phoneRaw }) => {
  const handleCall = () => {
    trackCallClick('final_cta_call', phoneDisplay);
  };

  const handleScrollToForm = () => {
    const formElement = document.getElementById('dispatch-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#0B0D10] border-t border-white/10 relative overflow-hidden">
      {/* Background Graphic Accent */}
      <div className="absolute inset-0 bg-radial from-[#FFB400]/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1.5 hazard-stripe-bar opacity-80" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-red-950/50 border border-red-500/30 rounded-full text-xs font-semibold text-red-300">
          <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
          <span>STAY SAFE · WE ARE DISPATCHING 24/7/365</span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight leading-none">
          DON'T WAIT ON A DARK SHOULDER.<br />
          <span className="text-[#FFB400]">WE'RE ROLLING IN 3 MINUTES.</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          One tap connects you directly to our Austin central dispatch desk. Fast arrival, locked-in upfront quote, and 100% damage-free flatbed towing.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href={`tel:${phoneRaw}`}
            onClick={handleCall}
            className="w-full sm:w-auto px-8 py-4 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-xl tracking-wide rounded-lg shadow-2xl shadow-[#E5322D]/40 flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Phone className="w-4 h-4 fill-current" />
            </div>
            <span>CALL {phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleScrollToForm}
            className="w-full sm:w-auto px-8 py-4 bg-[#FFB400] hover:bg-[#E5A200] text-black font-heading font-bold text-lg tracking-wider rounded-lg shadow-xl shadow-[#FFB400]/20 flex items-center justify-center gap-2.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>SUBMIT ONLINE DISPATCH</span>
            <ArrowDown className="w-4 h-4 text-black" />
          </button>
        </div>

        {/* Secondary Alternative: SMS Dispatch */}
        <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-400">
          <a
            href={`sms:${phoneRaw}?body=Need%20roadside%20assistance%20in%20Austin%20at:`}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FFB400] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#FFB400]" />
            <span>Prefer Text? Send SMS Dispatch</span>
          </a>
          <span className="text-slate-600">·</span>
          <span>TDLR Lic #00649210C</span>
        </div>

      </div>
    </section>
  );
};
