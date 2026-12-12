import React from 'react';
import { PhoneCall, Radio, CheckCircle, Navigation } from 'lucide-react';
import { trackCallClick } from '../utils/tracking';

interface HowItWorksProps {
  phoneDisplay: string;
  phoneRaw: string;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ phoneDisplay, phoneRaw }) => {
  const steps = [
    {
      num: '01',
      title: 'Call or Share Your Location',
      desc: 'Tap to call our 24/7 dispatch desk or use the "Share Location" button on this page. We pinpoint your mile marker or cross street immediately.',
      icon: Navigation,
      badge: '< 60 Seconds',
    },
    {
      num: '02',
      title: 'We Dispatch The Closest Truck',
      desc: 'Our GPS system alerts the nearest staging unit on I-35, MoPac, US-183, or Hwy 71. You receive an SMS tracking link with live driver ETA.',
      icon: Radio,
      badge: '3-Min Dispatch',
    },
    {
      num: '03',
      title: 'Driver Arrives & You Are Safe',
      desc: 'A background-checked, WreckMaster certified driver arrives in an average of 18 minutes, resolves the issue or loads your vehicle with soft straps.',
      icon: CheckCircle,
      badge: '18-Min Avg Arrival',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#11141B] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400]">
            Emergency Response Protocol
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            HOW OUR 24/7 DISPATCH GETS YOU MOVING
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            When you're stranded on an active highway shoulder, seconds matter. Here is how our 3-step rapid dispatch guarantees fastest arrival in Austin.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line behind steps on desktop */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#FFB400]/40 via-[#FFB400] to-[#FFB400]/40 -translate-y-8 z-0 pointer-events-none" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative z-10 bg-[#141820] border border-white/10 rounded-xl p-8 flex flex-col justify-between hover:border-[#FFB400]/50 transition-all shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-heading font-black text-4xl text-[#FFB400]/30 group-hover:text-[#FFB400] transition-colors tabular-nums">
                      {step.num}
                    </span>
                    <span className="px-2.5 py-1 bg-[#FFB400]/10 border border-[#FFB400]/25 rounded text-[11px] font-semibold text-[#FFB400]">
                      {step.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#FFB400] mb-5">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-white tracking-wide mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 text-xs text-slate-400">
                  Step {idx + 1} of 3 · Guaranteed Process
                </div>
              </div>
            );
          })}
        </div>

        {/* Dispatch Guarantee Box */}
        <div className="mt-12 p-6 sm:p-8 bg-[#0D0F12] border border-white/15 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-heading font-bold text-lg text-white">
              NEED HELP RIGHT THIS SECOND?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              Skip typing. Call our 24/7 central dispatch room directly.
            </p>
          </div>
          <a
            href={`tel:${phoneRaw}`}
            onClick={() => trackCallClick('how_it_works_call_box', phoneDisplay)}
            className="px-6 py-3.5 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-base tracking-wide rounded-lg shadow-lg flex items-center gap-2.5 whitespace-nowrap transition-transform hover:scale-105"
          >
            <PhoneCall className="w-4 h-4 fill-current" />
            <span>CALL {phoneDisplay} NOW</span>
          </a>
        </div>

      </div>
    </section>
  );
};
