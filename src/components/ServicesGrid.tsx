import React from 'react';
import { 
  Truck, 
  Zap, 
  Disc, 
  Key, 
  Fuel, 
  Anchor, 
  Bike, 
  ShieldAlert, 
  ArrowRight,
  PhoneCall 
} from 'lucide-react';
import { ServiceIssueId, ServiceItem } from '../types';
import { trackCallClick } from '../utils/tracking';

interface ServicesGridProps {
  onSelectService: (serviceId: ServiceIssueId) => void;
  phoneDisplay: string;
  phoneRaw: string;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ 
  onSelectService,
  phoneDisplay,
  phoneRaw 
}) => {
  const services: (ServiceItem & { icon: React.ElementType; featuredImage?: string })[] = [
    {
      id: 'emergency_tow',
      title: 'Emergency Flatbed Towing',
      shortDesc: 'Complete rollback flatbeds. 100% damage-free soft nylon wheel harnesses for cars, SUVs, and luxury EVs.',
      tagline: 'All 4 wheels off the pavement',
      icon: Truck,
      typicalResponse: '15-20 min',
      startingRateNote: 'Clear upfront hookup + mileage',
    },
    {
      id: 'jump_start',
      title: 'Jump Start & Battery Test',
      shortDesc: 'Commercial 3,000A booster packs for dead 12V/24V batteries. Free alternator charging system test on site.',
      tagline: 'High-amperage jump units',
      icon: Zap,
      typicalResponse: '12-16 min',
      startingRateNote: 'Fast flat rate roadside',
      featuredImage: '/src/assets/images/service_jumpstart_1797036399659.jpg',
    },
    {
      id: 'flat_tire',
      title: 'Mobile Flat Tire Change',
      shortDesc: 'Fast spare tire mounting with high-torque impact tools, lug nut extraction, and safety cone traffic perimeter.',
      tagline: 'Fast roadside swap',
      icon: Disc,
      typicalResponse: '14-18 min',
      startingRateNote: 'Flat rate spare installation',
      featuredImage: '/src/assets/images/service_flat_tire_1797036400282.jpg',
    },
    {
      id: 'car_lockout',
      title: 'Car Lockout Assistance',
      shortDesc: 'Non-destructive, scratch-free door access with specialized pneumatic air wedges and long-reach tools.',
      tagline: 'Zero weather-strip damage',
      icon: Key,
      typicalResponse: '15 min',
      startingRateNote: 'Standard vehicle lockout rate',
    },
    {
      id: 'fuel_delivery',
      title: 'Emergency Fuel Delivery',
      shortDesc: 'Delivery of 3 to 5 gallons of premium unleaded gasoline or ultra-low sulfur diesel directly to your stranded vehicle.',
      tagline: 'Get to nearest station',
      icon: Fuel,
      typicalResponse: '15-20 min',
      startingRateNote: 'Fuel cost + roadside dispatch',
    },
    {
      id: 'winch_recovery',
      title: 'Winching & Ditch Extraction',
      shortDesc: 'Heavy-duty steel cable & synthetic line winching for vehicles stuck in mud, deep gravel, retention ditches, or medians.',
      tagline: 'Up to 20,000 lb pull capacity',
      icon: Anchor,
      typicalResponse: '18-25 min',
      startingRateNote: 'Rigging assessment quote',
    },
    {
      id: 'motorcycle_tow',
      title: 'Motorcycle & Exotic Transport',
      shortDesc: 'Specialized low-angle ramp flatbeds with wheel chocks and soft-loop ratchet harnesses designed for sport & cruiser bikes.',
      tagline: 'Zero fairing or fork compression',
      icon: Bike,
      typicalResponse: '18-22 min',
      startingRateNote: 'Specialty carrier rate',
    },
    {
      id: 'flatbed_tow',
      title: 'Commercial & Fleet Recovery',
      shortDesc: 'Medium-duty transport for Sprinter cargo vans, box trucks, utility vehicles, and dual-rear-wheel commercial fleets.',
      tagline: 'Fleet accounts & commercial invoices',
      icon: ShieldAlert,
      typicalResponse: '20 min',
      startingRateNote: 'Itemized fleet billing',
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#0D0F12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
              <span>●</span> Fast Austin Roadside Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
              RAPID TOWING &amp; EMERGENCY SERVICES
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Every truck in our fleet is fully rigged for roadside repairs and damage-free towing. Choose your service below for immediate dispatch.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <a
              href={`tel:${phoneRaw}`}
              onClick={() => trackCallClick('services_header_phone', phoneDisplay)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-sm rounded-lg shadow-md transition-all hover:scale-[1.02]"
            >
              <PhoneCall className="w-4 h-4 fill-current" />
              <span>CALL DISPATCH: {phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Services Grid (8 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group bg-[#13171F] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#FFB400]/60 transition-all duration-200 hover:-translate-y-1 shadow-lg shadow-black/40"
              >
                {/* Optional Photo Spotlight */}
                {service.featuredImage && (
                  <div className="h-44 w-full relative overflow-hidden bg-slate-900 border-b border-white/10">
                    <img
                      src={service.featuredImage}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-90"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#0D0F12]/80 backdrop-blur-sm border border-white/20 rounded text-[11px] font-semibold text-[#FFB400]">
                      {service.typicalResponse}
                    </div>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-[#FFB400]/10 border border-[#FFB400]/25 flex items-center justify-center text-[#FFB400] group-hover:bg-[#FFB400] group-hover:text-black transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      {!service.featuredImage && (
                        <span className="text-[11px] text-slate-400 font-medium bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                          ETA ~{service.typicalResponse}
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading font-bold text-xl text-white tracking-wide group-hover:text-[#FFB400] transition-colors mb-2">
                      {service.title}
                    </h3>
                    
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Pricing:</span>
                      <strong className="text-white font-medium">{service.startingRateNote}</strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="w-full py-2.5 px-3 bg-white/5 hover:bg-[#FFB400] hover:text-black text-white font-heading font-bold text-xs tracking-wider rounded-md border border-white/10 hover:border-[#FFB400] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>SELECT &amp; DISPATCH</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
