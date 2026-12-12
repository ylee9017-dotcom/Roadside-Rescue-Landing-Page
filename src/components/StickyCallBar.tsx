import React from 'react';
import { Phone, Navigation } from 'lucide-react';
import { trackCallClick } from '../utils/tracking';

interface StickyCallBarProps {
  phoneDisplay: string;
  phoneRaw: string;
}

export const StickyCallBar: React.FC<StickyCallBarProps> = ({ phoneDisplay, phoneRaw }) => {
  const handleCall = () => {
    trackCallClick('mobile_sticky_call_bar', phoneDisplay);
  };

  const handleScrollToForm = () => {
    const formElement = document.getElementById('dispatch-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside 
      aria-label="Emergency roadside dispatch bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0D0F12]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-2xl safe-area-inset-bottom"
      style={{ maxHeight: '68px' }}
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        
        {/* Emergency Call Button (Red) */}
        <a
          href={`tel:${phoneRaw}`}
          onClick={handleCall}
          className="h-11 px-3 bg-[#E5322D] active:bg-[#C92420] text-white font-heading font-bold text-sm tracking-wide rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-[#E5322D]/30 transition-transform active:scale-95"
          aria-label={`Emergency Call ${phoneDisplay}`}
        >
          <Phone className="w-4 h-4 fill-current shrink-0" />
          <span className="truncate">CALL NOW 24/7</span>
        </a>

        {/* Request Dispatch Button (Amber) */}
        <button
          type="button"
          onClick={handleScrollToForm}
          className="h-11 px-3 bg-[#FFB400] active:bg-[#E5A200] text-black font-heading font-bold text-sm tracking-wide rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-[#FFB400]/20 transition-transform active:scale-95 cursor-pointer"
          aria-label="Request Roadside Help Online"
        >
          <Navigation className="w-4 h-4 shrink-0 text-black" />
          <span className="truncate">REQUEST HELP</span>
        </button>

      </div>
    </aside>
  );
};
