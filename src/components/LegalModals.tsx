import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

export type ModalType = 'privacy' | 'terms' | 'licenses' | null;

interface LegalModalProps {
  modalType: ModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ modalType, onClose }) => {
  if (!modalType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#141820] border border-white/20 rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl text-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 font-heading font-bold text-lg text-white">
            {modalType === 'privacy' && (
              <>
                <FileText className="w-5 h-5 text-[#FFB400]" />
                <span>PRIVACY POLICY</span>
              </>
            )}
            {modalType === 'terms' && (
              <>
                <FileText className="w-5 h-5 text-[#FFB400]" />
                <span>TERMS OF TOWING SERVICE</span>
              </>
            )}
            {modalType === 'licenses' && (
              <>
                <ShieldCheck className="w-5 h-5 text-[#FFB400]" />
                <span>LICENSES &amp; REGULATORY COMPLIANCE</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {modalType === 'privacy' && (
            <>
              <p>
                <strong>Apex Roadside &amp; Towing Co.</strong> respects your privacy. When you request emergency dispatch through this website or by phone, we collect only the information necessary to locate and service your vehicle: your name, phone number, vehicle details, and GPS location.
              </p>
              <h4 className="font-heading font-bold text-white text-base pt-2">Information Use &amp; SMS Dispatch</h4>
              <p>
                Your phone number is used exclusively to send dispatch notifications, live driver tracking links, and digital receipts for insurance reimbursement. We never sell, rent, or distribute your phone number or location data to third-party telemarketers.
              </p>
              <h4 className="font-heading font-bold text-white text-base pt-2">Geolocation Data</h4>
              <p>
                GPS coordinates collected via the "Share My Location" tool are transmitted securely over HTTPS directly to our dispatch system to route the nearest tow truck to your vehicle.
              </p>
            </>
          )}

          {modalType === 'terms' && (
            <>
              <p>
                All towing and roadside assistance operations performed by Apex Roadside &amp; Towing Co. are governed by Texas Department of Licensing and Regulation (TDLR) Chapter 86 regulations and Texas Occupations Code Chapter 2308.
              </p>
              <h4 className="font-heading font-bold text-white text-base pt-2">1. Upfront Pricing Policy</h4>
              <p>
                Quotes provided by dispatch are binding for the specified vehicle and location described. If additional equipment (e.g. secondary winching, detached wheels, or low-clearance dollies) is required upon arrival due to undisclosed damage, the driver will explain any rate adjustments before commencing work.
              </p>
              <h4 className="font-heading font-bold text-white text-base pt-2">2. Liability &amp; Cargo Protection</h4>
              <p>
                All customer vehicles are covered by our $2,000,000 on-hook commercial cargo and liability insurance policy during transit. Soft nylon straps are utilized to prevent cosmetic damage to wheels and suspension parts.
              </p>
            </>
          )}

          {modalType === 'licenses' && (
            <>
              <p>
                Apex Roadside &amp; Towing Co. is fully licensed, insured, and certified to operate consent and non-consent emergency recovery across the State of Texas:
              </p>
              <ul className="list-disc pl-5 space-y-2 pt-2">
                <li><strong>Texas Department of Licensing &amp; Regulation (TDLR):</strong> Towing Company License #00649210C</li>
                <li><strong>United States Department of Transportation (USDOT):</strong> Carrier #3184920</li>
                <li><strong>Motor Carrier Identification (TxDMV):</strong> Active Certificate of Authority</li>
                <li><strong>Commercial Liability &amp; Garagekeepers:</strong> $2,000,000 active policy underwritten by Great American Insurance Group</li>
                <li><strong>Driver Training:</strong> All operators are certified WreckMaster Light &amp; Medium-Duty Recovery Specialists</li>
              </ul>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#0D0F12] border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white font-heading font-semibold text-xs rounded-lg transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
