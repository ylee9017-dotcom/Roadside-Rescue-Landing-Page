import React from 'react';
import { Phone, ArrowDown, Star, ShieldCheck, Clock, Award } from 'lucide-react';
import { RequestForm } from './RequestForm';
import { trackCallClick } from '../utils/tracking';
import { ServiceIssueId } from '../types';

interface HeroProps {
  phoneDisplay: string;
  phoneRaw: string;
  preselectedIssue?: ServiceIssueId | null;
}

export const Hero: React.FC<HeroProps> = ({ 
  phoneDisplay, 
  phoneRaw,
  preselectedIssue 
}) => {
  const handleCall = () => {
    trackCallClick('hero_primary_call_button', phoneDisplay);
  };

  const handleScrollToForm = () => {
    const formElement = document.getElementById('dispatch-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[760px] flex items-center bg-[#0D0F12] overflow-hidden">
      {/* Background Image with Deep Contrast Dark Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_flatbed_night_1797036399229.jpg"
          alt="Heavy-duty commercial flatbed tow truck with amber warning beacons active on Austin highway shoulder"
          className="w-full h-full object-cover object-center filter brightness-60"
          referrerPolicy="no-referrer"
        />
        {/* Measured Scrim for WCAG AA readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/95 via-[#0D0F12]/90 to-[#0D0F12]/80 lg:to-[#0D0F12]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Urgent, Benefit-Led Value Proposition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Live Dispatch Ribbon */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FFB400]/15 border border-[#FFB400]/30 rounded-full text-xs font-semibold text-[#FFB400]">
              <span className="w-2 h-2 rounded-full bg-[#FFB400] animate-ping" />
              <span>STATIONED ACROSS I-35, MOPAC, US-183 & HWY 71</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white leading-none tracking-tight">
                24/7 TOWING &amp; ROADSIDE HELP IN <span className="text-[#FFB400]">AUSTIN, TX</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl text-balance">
                Stranded? We're on our way. Average arrival time: <strong className="text-white font-semibold underline decoration-[#FFB400] decoration-2 underline-offset-4">18 minutes</strong>. Certified flatbed &amp; wheel-lift trucks rolling 24 hours a day, 365 days a year.
              </p>
            </div>

            {/* CTA Button Row */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={`tel:${phoneRaw}`}
                onClick={handleCall}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-lg sm:text-xl tracking-wide rounded-lg shadow-xl shadow-[#E5322D]/40 transition-all hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
                aria-label={`Call Dispatch Now at ${phoneDisplay}`}
              >
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <Phone className="w-4 h-4 fill-current" />
                </div>
                <span>CALL {phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleScrollToForm}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-heading font-semibold text-base sm:text-lg tracking-wider rounded-lg border border-white/20 hover:border-[#FFB400] transition-all cursor-pointer"
              >
                <span>REQUEST HELP ONLINE</span>
                <ArrowDown className="w-4 h-4 text-[#FFB400]" />
              </button>
            </div>

            {/* Trust Proof Row */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <div className="flex text-[#FFB400]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#FFB400]" />
                  ))}
                </div>
                <div>
                  <span className="font-bold text-white block">4.9 / 5.0 Rating</span>
                  <span className="text-slate-400 text-[11px]">640+ Verified Reviews</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#FFB400] shrink-0" />
                <div>
                  <span className="font-bold text-white block">Licensed &amp; Insured</span>
                  <span className="text-slate-400 text-[11px]">$2M Commercial Policy</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#FFB400] shrink-0" />
                <div>
                  <span className="font-bold text-white block">14 Years Serving TX</span>
                  <span className="text-slate-400 text-[11px]">WreckMaster Certified</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Lead Form */}
          <div className="lg:col-span-5 w-full">
            <RequestForm 
              preselectedIssue={preselectedIssue}
              phoneDisplay={phoneDisplay}
              phoneRaw={phoneRaw}
            />
          </div>

        </div>
      </div>

      {/* Angled Safety Road-Divider Strip */}
      <div className="absolute bottom-0 left-0 right-0 h-2 hazard-stripe-bar opacity-80" />
    </section>
  );
};
