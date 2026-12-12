import React, { useState } from 'react';
import { MapPin, Navigation, Radio, Check } from 'lucide-react';
import { ServiceArea } from '../types';

export const ServiceAreasMap: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('All');

  const areas: ServiceArea[] = [
    {
      name: 'Downtown & Central Austin',
      zone: 'Travis County',
      avgArrivalMin: 15,
      activeUnits: 4,
      highlightRoute: 'I-35, MoPac / Loop 1, Lamar Blvd, 6th St',
    },
    {
      name: 'South Austin, Buda & Kyle',
      zone: 'Hays County',
      avgArrivalMin: 18,
      activeUnits: 3,
      highlightRoute: 'I-35 South, Slaughter Ln, FM 1626, Hwy 290',
    },
    {
      name: 'North Austin & Pflugerville',
      zone: 'Travis County',
      avgArrivalMin: 16,
      activeUnits: 3,
      highlightRoute: 'Parmer Ln, Wells Branch, Tech Ridge, SH-45',
    },
    {
      name: 'Round Rock & Georgetown',
      zone: 'Williamson County',
      avgArrivalMin: 19,
      activeUnits: 3,
      highlightRoute: 'I-35 North, University Blvd, Hwy 79',
    },
    {
      name: 'Cedar Park & Leander',
      zone: 'Williamson County',
      avgArrivalMin: 18,
      activeUnits: 2,
      highlightRoute: 'US-183 / 183A Tollway, Whitestone Blvd',
    },
    {
      name: 'Westlake Hills, Lakeway & Bee Cave',
      zone: 'Travis County',
      avgArrivalMin: 20,
      activeUnits: 2,
      highlightRoute: 'Loop 360, Bee Cave Rd, FM 620, Hwy 71 West',
    },
    {
      name: 'East Austin & Austin-Bergstrom Airport (ABIA)',
      zone: 'Travis County',
      avgArrivalMin: 16,
      activeUnits: 3,
      highlightRoute: 'Hwy 71, SH-130 Tollway, Airport Blvd, Riverside Dr',
    },
  ];

  const filteredAreas = selectedZone === 'All' 
    ? areas 
    : areas.filter(a => a.zone === selectedZone);

  return (
    <section id="service-areas" className="py-16 lg:py-24 bg-[#0D0F12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
              <span>●</span> Austin Metro Corridor Coverage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
              COMMUNITIES &amp; HIGHWAYS WE SERVE
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              We operate staged trucks 24 hours a day along every primary Austin expressway and arterial road, guaranteeing an 18-minute arrival target.
            </p>
          </div>

          {/* Interactive Zone Filter Tabs (Functional Button controls conforming to §1.A) */}
          <div className="flex items-center gap-1.5 p-1 bg-[#141820] border border-white/10 rounded-lg shrink-0">
            {['All', 'Travis County', 'Williamson County', 'Hays County'].map((zone) => (
              <button
                key={zone}
                type="button"
                aria-pressed={selectedZone === zone}
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  selectedZone === zone
                    ? 'bg-[#FFB400] text-black shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column: Area Cards on Left + Live Tactical Vector Map on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Filtered Area Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredAreas.map((area, idx) => (
              <div
                key={idx}
                className="bg-[#13171F] border border-white/10 rounded-xl p-5 hover:border-[#FFB400]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-[#FFB400] uppercase tracking-wider">
                      {area.zone}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                      <Radio className="w-3 h-3 animate-pulse" />
                      {area.activeUnits} Trucks Active
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-2 tracking-wide">
                    {area.name}
                  </h3>

                  <p className="text-xs text-slate-300">
                    <strong className="text-white">Corridors:</strong> {area.highlightRoute}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Target Response:</span>
                  <span className="font-heading font-bold text-white tabular-nums">
                    ~{area.avgArrivalMin} Minutes
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Tactical Radar & Austin Highway Grid Map */}
          <div className="lg:col-span-5 bg-[#141820] border border-white/10 rounded-xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white font-heading font-bold text-base">
                  <Navigation className="w-4 h-4 text-[#FFB400]" />
                  <span>AUSTIN REGIONAL DISPATCH GRID</span>
                </div>
                <span className="text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
                  20 Trucks Active
                </span>
              </div>

              {/* Styled Vector Road Map Illustration with Highway Nodes */}
              <div className="relative h-64 sm:h-72 w-full bg-[#0D0F12] border border-white/10 rounded-lg overflow-hidden p-4 flex items-center justify-center">
                {/* SVG Highway Grid */}
                <svg className="w-full h-full text-slate-800" viewBox="0 0 400 300" fill="none">
                  {/* Subtle Grid Lines */}
                  <line x1="0" y1="75" x2="400" y2="75" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="0" y1="225" x2="400" y2="225" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="100" y1="0" x2="100" y2="300" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="200" y1="0" x2="200" y2="300" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="300" y1="0" x2="300" y2="300" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />

                  {/* Colorado River / Lady Bird Lake */}
                  <path d="M 0 160 Q 120 180 200 150 T 400 170" stroke="#1E293B" strokeWidth="8" fill="none" />

                  {/* I-35 Spine (Amber Highway Line) */}
                  <path d="M 230 10 L 220 120 L 210 180 L 190 290" stroke="#FFB400" strokeWidth="3" strokeOpacity="0.8" />
                  
                  {/* MoPac Expressway */}
                  <path d="M 140 20 L 150 140 L 160 280" stroke="#E2E8F0" strokeWidth="2" strokeOpacity="0.5" />

                  {/* US-183 Highway */}
                  <path d="M 50 40 L 260 170 L 370 260" stroke="#E2E8F0" strokeWidth="2" strokeOpacity="0.5" />

                  {/* Hwy 71 / Ben White */}
                  <path d="M 30 210 L 220 200 L 380 230" stroke="#E2E8F0" strokeWidth="2" strokeOpacity="0.5" />

                  {/* SH-130 Tollway */}
                  <path d="M 340 10 L 330 140 L 320 290" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="3 3" strokeOpacity="0.6" />

                  {/* Staged Truck Pins */}
                  <circle cx="225" cy="60" r="5" fill="#FFB400" />
                  <circle cx="215" cy="140" r="5" fill="#FFB400" />
                  <circle cx="200" cy="230" r="5" fill="#FFB400" />
                  <circle cx="150" cy="110" r="5" fill="#FFB400" />
                  <circle cx="110" cy="70" r="5" fill="#FFB400" />
                  <circle cx="290" cy="210" r="5" fill="#FFB400" />

                  {/* Labels on SVG */}
                  <text x="238" y="65" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Round Rock Unit</text>
                  <text x="228" y="145" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">Downtown Unit</text>
                  <text x="210" y="235" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">South Austin Unit</text>
                  <text x="75" y="115" fill="#CBD5E1" fontSize="9" fontFamily="sans-serif">MoPac / Westlake</text>
                  <text x="295" y="225" fill="#CBD5E1" fontSize="9" fontFamily="sans-serif">ABIA Airport</text>
                </svg>

                <div className="absolute bottom-2 right-3 text-[10px] text-slate-400 bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
                  Live Dispatch Grid
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Check className="w-4 h-4 text-[#FFB400] shrink-0 mt-0.5" />
                <span>Coverage includes all tollways, state highways, residential streets &amp; apartment parking garages.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <Check className="w-4 h-4 text-[#FFB400] shrink-0 mt-0.5" />
                <span>Interstate long-distance transport available to San Antonio, Houston, and Dallas-Fort Worth.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
