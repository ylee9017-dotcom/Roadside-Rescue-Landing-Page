import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { ReviewItem } from '../types';

export const ReviewCards: React.FC = () => {
  const reviews: ReviewItem[] = [
    {
      id: 'rev-1',
      name: 'Marcus Vance',
      city: 'Downtown Austin',
      vehicle: 'Tesla Model Y',
      serviceType: 'Emergency Flatbed Tow',
      stars: 5,
      timeAgo: 'Yesterday',
      quote: 'Blew a tire on MoPac during rush hour. Most companies quoted a 2-hour wait. Apex had a rollback flatbed at my bumper in 16 minutes flat. The driver used soft wheel straps and treated my Tesla with incredible care. The upfront price was exactly what I paid.',
      verified: true,
    },
    {
      id: 'rev-2',
      name: 'Elena Rostova',
      city: 'Round Rock',
      vehicle: '2023 Honda CR-V',
      serviceType: 'Battery Jump Start',
      stars: 5,
      timeAgo: '3 days ago',
      quote: 'Stranded in the HEB parking lot at 10 PM with my two kids. Called Apex and spoke with a real dispatcher in Austin immediately. The tech arrived in 14 minutes with a commercial jump box, started the car, and tested our alternator on the spot. Lifesavers!',
      verified: true,
    },
    {
      id: 'rev-3',
      name: 'David Alvarez',
      city: 'South Austin (Buda)',
      vehicle: 'Ford F-250 Super Duty',
      serviceType: 'Mud & Ditch Winch Out',
      stars: 5,
      timeAgo: '1 week ago',
      quote: 'Slid into a saturated mud embankment after heavy rains off FM 1626. Driver Brandon arrived with heavy rigging and pulled my 8,000lb diesel truck out in 20 minutes without a single scratch to the frame or bumper. Professional and fair rate.',
      verified: true,
    },
    {
      id: 'rev-4',
      name: 'Sarah Chen',
      city: 'Cedar Park',
      vehicle: 'BMW 330i',
      serviceType: 'Car Lockout Rescue',
      stars: 5,
      timeAgo: '2 weeks ago',
      quote: 'Accidentally locked my keys inside while pumping gas on US-183. Apex unlocked my door within 2 minutes of arriving using soft air-pump wedges. Zero scratches to the door frame or rubber trim. Outstanding service and polite driver.',
      verified: true,
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#11141B] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Reviews Metric Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
              <span>●</span> Verified Austin Motorists
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
              REAL ROADSIDE EXPERIENCES
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              We know you are stressed when you call us. Here is how our Austin dispatch and drivers treated real local drivers when they needed help.
            </p>
          </div>

          {/* Social Proof Aggregate Card */}
          <div className="bg-[#141820] border border-white/15 rounded-xl p-5 shrink-0 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="text-2xl font-heading font-black text-[#FFB400] tabular-nums">4.9</span>
            </div>
            <div>
              <div className="flex text-[#FFB400] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FFB400]" />
                ))}
              </div>
              <p className="text-xs text-slate-300">
                Based on <strong className="text-white font-semibold">640+ Google &amp; Local Reviews</strong>
              </p>
            </div>
          </div>
        </div>

        {/* 4 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#141820] border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-[#FFB400]/40 transition-colors shadow-lg"
            >
              <div className="space-y-3">
                {/* Stars + Time */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#FFB400]">
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FFB400]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.timeAgo}</span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Details (Clean unboxed metadata) */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-white tracking-wide">
                    {rev.name}
                  </span>
                  {rev.verified && (
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-400">
                  <span>{rev.city}</span> · <span>{rev.vehicle}</span>
                </div>
                <div className="text-[11px] text-[#FFB400] font-medium">
                  {rev.serviceType}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
