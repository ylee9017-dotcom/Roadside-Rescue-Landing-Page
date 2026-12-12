import React from 'react';
import { Phone, Shield, Radio } from 'lucide-react';
import { trackCallClick } from '../utils/tracking';

interface HeaderProps {
  phoneDisplay: string;
  phoneRaw: string;
}

export const Header: React.FC<HeaderProps> = ({ phoneDisplay, phoneRaw }) => {
  const handleCall = () => {
    trackCallClick('header_call_button', phoneDisplay);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0D0F12]/95 backdrop-blur-md border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Zone: 1-line wordmark with industrial towing emblem */}
        <a 
          href="#" 
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400] rounded-sm py-1"
          aria-label="Apex Roadside & Towing Co. Home"
        >
          <div className="w-10 h-10 rounded bg-[#FFB400] text-black flex items-center justify-center font-black text-xl tracking-tighter shadow-md shadow-[#FFB400]/20 group-hover:scale-105 transition-transform">
            <span className="font-heading font-black">▲</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-heading font-bold tracking-wider text-white">
                APEX <span className="text-[#FFB400]">TOWING</span>
              </span>
            </div>
            <span className="text-[11px] font-medium tracking-widest text-slate-400 uppercase hidden sm:block">
              24/7 Austin Metro Roadside & Recovery
            </span>
          </div>
        </a>

        {/* Center Live Dispatch Indicator (Quiet unboxed metadata) */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-slate-300 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Austin Dispatch Live</span>
          </div>
          <span className="text-slate-600">·</span>
          <span>Avg Arrival: <strong className="text-white font-semibold">18 Min</strong></span>
          <span className="text-slate-600">·</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Shield className="w-3 h-3 text-[#FFB400]" />
            TDLR Lic #00649210C
          </span>
        </div>

        {/* Primary Call Action: Emergency Red */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${phoneRaw}`}
            onClick={handleCall}
            className="flex items-center gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-sm sm:text-base tracking-wide rounded-md shadow-lg shadow-[#E5322D]/30 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap group focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={`Call 24/7 Dispatch at ${phoneDisplay}`}
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Phone className="w-3.5 h-3.5 fill-current" />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-red-200 hidden sm:block">
                Emergency 24/7 Call
              </span>
              <span className="text-sm sm:text-base font-bold tabular-nums">
                {phoneDisplay}
              </span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
};
