import React from 'react';
import { Phone, MapPin, Shield } from 'lucide-react';
import { ModalType } from './LegalModals';
import { trackCallClick } from '../utils/tracking';

interface FooterProps {
  phoneDisplay: string;
  phoneRaw: string;
  onOpenModal: (type: ModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  phoneDisplay, 
  phoneRaw,
  onOpenModal 
}) => {
  return (
    <footer className="bg-[#090B0E] border-t border-white/10 text-slate-400 text-xs py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded bg-[#FFB400] text-black font-black flex items-center justify-center font-heading text-sm">
                ▲
              </span>
              <span className="font-heading font-bold text-lg text-white tracking-wide">
                APEX <span className="text-[#FFB400]">TOWING</span> &amp; RECOVERY
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              24/7 emergency flatbed towing and roadside assistance across Austin, Round Rock, Cedar Park, Buda, Kyle, and Central Texas.
            </p>
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#FFB400]" />
              <span>TDLR Lic #00649210C · USDOT #3184920</span>
            </div>
          </div>

          {/* Col 2: Central Depot Address & Phone */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Austin Central Dispatch
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FFB400] shrink-0 mt-0.5" />
                <span>
                  4801 E 7th St<br />
                  Austin, TX 78702
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FFB400] shrink-0" />
                <a 
                  href={`tel:${phoneRaw}`}
                  onClick={() => trackCallClick('footer_phone', phoneDisplay)}
                  className="text-white hover:text-[#FFB400] font-bold font-mono transition-colors"
                >
                  {phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Service Corridors */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Primary Highway Patrols
            </h4>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>Interstate 35 (Exits 220 to 256)</li>
              <li>MoPac Expressway (Loop 1)</li>
              <li>US-183 / 183A Toll Corridor</li>
              <li>Hwy 71 &amp; SH-130 Austin Bypass</li>
              <li>Loop 360 / Capital of Texas Hwy</li>
            </ul>
          </div>

          {/* Col 4: Regulatory & Compliance */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Consumer Trust &amp; Legal
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button
                type="button"
                onClick={() => onOpenModal('licenses')}
                className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                State Licensing &amp; TDLR Verification
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('privacy')}
                className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy (SMS &amp; Geolocation)
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('terms')}
                className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Terms of Towing Service
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs text-center sm:text-left">
          <p>© {new Date().getFullYear()} Apex Roadside &amp; Towing Co. All rights reserved. Registered commercial motor carrier in the State of Texas.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Average Arrival: 18 Min</span>
            <span>·</span>
            <span>24/7 Live Human Dispatch</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
