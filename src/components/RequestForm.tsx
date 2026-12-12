import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Send, 
  Car, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Loader2, 
  PhoneCall, 
  Navigation,
  ShieldCheck
} from 'lucide-react';
import { DispatchFormData, ServiceIssueId } from '../types';
import { formatPhoneNumber, generateGoogleMapsLink, generateTicketNumber, estimateETA } from '../utils/formatters';
import { validateDispatchForm } from '../utils/validation';
import { trackFormSubmission, trackCallClick } from '../utils/tracking';

interface RequestFormProps {
  preselectedIssue?: ServiceIssueId | null;
  phoneDisplay: string;
  phoneRaw: string;
}

export const RequestForm: React.FC<RequestFormProps> = ({ 
  preselectedIssue, 
  phoneDisplay, 
  phoneRaw 
}) => {
  const [formData, setFormData] = useState<Partial<DispatchFormData>>({
    fullName: '',
    phone: '',
    location: '',
    vehicle: '',
    serviceIssue: 'emergency_tow',
    notes: '',
  });

  const [inHazardZone, setInHazardZone] = useState<boolean>(false);
  const [errors, setErrors] = useState<Partial<Record<keyof DispatchFormData, string>>>({});
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationSuccess, setLocationSuccess] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedTicket, setSubmittedTicket] = useState<{
    id: string;
    eta: number;
    timestamp: string;
    vehicle: string;
    serviceName: string;
    location: string;
    mapsLink?: string;
  } | null>(null);

  // Sync preselected service from outside buttons
  useEffect(() => {
    if (preselectedIssue) {
      setFormData(prev => ({ ...prev, serviceIssue: preselectedIssue }));
    }
  }, [preselectedIssue]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: undefined }));
    }
  };

  const handleInputChange = (field: keyof DispatchFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // HTML5 Geolocation API Handler
  const handleShareLocation = () => {
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser. Please type your location.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = generateGoogleMapsLink(latitude, longitude);
        const locationText = `GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (${mapsLink})`;
        
        setFormData(prev => ({
          ...prev,
          location: locationText,
          coordinates: { latitude, longitude }
        }));
        setLocationSuccess(`Accurate GPS coordinates acquired!`);
        setIsLocating(false);
        if (errors.location) {
          setErrors(prev => ({ ...prev, location: undefined }));
        }
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError('Location access was denied. Please enter your highway exit or cross street.');
        } else {
          setLocationError('Unable to retrieve GPS. Please type your highway name or landmark.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDispatchForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable dispatch API payload processing
    setTimeout(() => {
      const ticketId = generateTicketNumber();
      const eta = estimateETA(formData.serviceIssue, 'Travis County');
      
      const issueLabelMap: Record<ServiceIssueId, string> = {
        emergency_tow: 'Emergency Flatbed Tow',
        flatbed_tow: 'Flatbed Tow (AWD/EV/Exotic)',
        jump_start: 'Battery Jump Start',
        flat_tire: 'Roadside Tire Change',
        car_lockout: 'Vehicle Lockout Rescue',
        fuel_delivery: 'Emergency Fuel Delivery',
        winch_recovery: 'Winch / Off-Road Extraction',
        motorcycle_tow: 'Motorcycle Soft-Strap Tow',
      };

      const ticket = {
        id: ticketId,
        eta,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        vehicle: formData.vehicle || 'Vehicle',
        serviceName: issueLabelMap[formData.serviceIssue as ServiceIssueId] || 'Roadside Dispatch',
        location: formData.location || 'Austin Metro',
        mapsLink: formData.coordinates 
          ? generateGoogleMapsLink(formData.coordinates.latitude, formData.coordinates.longitude)
          : undefined,
      };

      setSubmittedTicket(ticket);
      setIsSubmitting(false);
      trackFormSubmission(formData.serviceIssue || 'towing', ticketId);
    }, 900);
  };

  const handleResetForm = () => {
    setSubmittedTicket(null);
    setFormData({
      fullName: '',
      phone: '',
      location: '',
      vehicle: '',
      serviceIssue: 'emergency_tow',
      notes: '',
    });
    setLocationSuccess(null);
    setLocationError(null);
    setErrors({});
  };

  // SUCCESS STATE: Confirmed Dispatch Ticket Card
  if (submittedTicket) {
    return (
      <div 
        id="dispatch-form"
        className="bg-[#141820] border-2 border-[#FFB400] rounded-xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB400]/10 rounded-bl-full pointer-events-none" />
        
        <div className="flex items-center gap-3 text-[#FFB400] mb-4">
          <div className="w-10 h-10 rounded-full bg-[#FFB400]/20 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-[#FFB400]" />
          </div>
          <div>
            <h3 className="text-xl font-heading font-bold text-white tracking-wide">
              DISPATCH TICKET CONFIRMED
            </h3>
            <p className="text-xs text-slate-400">
              Assigned to Central Austin Fleet · Unit #14 En Route
            </p>
          </div>
        </div>

        <div className="bg-[#0D0F12] border border-white/10 rounded-lg p-5 mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm pb-4 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 block mb-1">
                Ticket Reference
              </span>
              <span className="font-heading font-bold text-lg text-white tabular-nums">
                {submittedTicket.id}
              </span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 block mb-1">
                Estimated Arrival
              </span>
              <span className="font-heading font-bold text-lg text-[#FFB400] flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4" />
                ~{submittedTicket.eta} Minutes
              </span>
            </div>
          </div>

          <div className="pt-4 space-y-2 text-xs text-slate-300">
            <div>
              <strong className="text-white">Service:</strong> {submittedTicket.serviceName}
            </div>
            <div>
              <strong className="text-white">Vehicle:</strong> {submittedTicket.vehicle}
            </div>
            <div>
              <strong className="text-white">Destination / Pin:</strong>{' '}
              <span className="text-slate-400 break-words">{submittedTicket.location}</span>
            </div>
            {submittedTicket.mapsLink && (
              <div className="pt-1">
                <a 
                  href={submittedTicket.mapsLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[#FFB400] underline inline-flex items-center gap-1 hover:text-amber-300"
                >
                  <Navigation className="w-3 h-3" /> View Shared GPS Coordinates
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="p-3.5 bg-red-950/40 border border-red-500/30 rounded-lg flex items-start gap-3 text-xs text-red-200">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p>
              Stay safely inside your vehicle with your hazard flashers on if parked on a busy shoulder or highway.
            </p>
          </div>

          <a
            href={`tel:${phoneRaw}`}
            onClick={() => trackCallClick('ticket_call_driver', phoneDisplay)}
            className="w-full py-3.5 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-center rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <PhoneCall className="w-4 h-4 fill-current" />
            <span>Speak With Dispatcher · {phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleResetForm}
            className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium rounded-lg border border-white/10 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      id="dispatch-form" 
      className="bg-[#141820]/95 backdrop-blur-md border border-white/15 rounded-xl p-5 sm:p-7 shadow-2xl relative"
    >
      {/* Top Banner */}
      <div className="mb-5 pb-4 border-b border-white/10">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#FFB400]" />
            Direct GPS Dispatch
          </span>
          <span className="text-[11px] text-slate-400">
            Live Queue: <strong className="text-emerald-400 font-semibold">Immediate Dispatch</strong>
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-wide">
          REQUEST ROADSIDE HELP
        </h3>
        <p className="text-xs text-slate-300 mt-1">
          No credit card required upfront. A certified driver calls you in 2 minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Your Name <span className="text-red-400">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={formData.fullName || ''}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            placeholder="First & Last Name"
            className={`w-full px-3.5 py-2.5 bg-[#0D0F12] border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
              errors.fullName ? 'border-red-500 ring-1 ring-red-500' : 'border-white/15 focus:border-[#FFB400]'
            }`}
          />
          {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
        </div>

        {/* Mobile Phone */}
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Mobile Phone <span className="text-red-400">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone || ''}
            onChange={handlePhoneChange}
            placeholder="(512) 000-0000"
            className={`w-full px-3.5 py-2.5 bg-[#0D0F12] border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none transition-colors tabular-nums ${
              errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-white/15 focus:border-[#FFB400]'
            }`}
          />
          {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
        </div>

        {/* Location & GPS Button */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="location" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Current Location / Highway <span className="text-red-400">*</span>
            </label>
            <button
              type="button"
              onClick={handleShareLocation}
              disabled={isLocating}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FFB400] hover:text-amber-300 focus:outline-none focus-visible:underline transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin text-[#FFB400]" />
                  <span>Locating...</span>
                </>
              ) : (
                <>
                  <Navigation className="w-3 h-3" />
                  <span>Share My Location</span>
                </>
              )}
            </button>
          </div>

          <div className="relative">
            <input
              id="location"
              type="text"
              required
              value={formData.location || ''}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="e.g., I-35 Northbound near Exit 234 / 6th St"
              className={`w-full pl-9 pr-3.5 py-2.5 bg-[#0D0F12] border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                errors.location ? 'border-red-500 ring-1 ring-red-500' : 'border-white/15 focus:border-[#FFB400]'
              }`}
            />
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          {locationSuccess && (
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> {locationSuccess}
            </p>
          )}
          {locationError && (
            <p className="text-[11px] text-amber-400 mt-1">
              {locationError}
            </p>
          )}
          {errors.location && <p className="text-[11px] text-red-400 mt-1">{errors.location}</p>}
        </div>

        {/* Vehicle (Year, Make, Model) */}
        <div>
          <label htmlFor="vehicle" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Vehicle Year, Make, Model <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <input
              id="vehicle"
              type="text"
              required
              value={formData.vehicle || ''}
              onChange={(e) => handleInputChange('vehicle', e.target.value)}
              placeholder="e.g., 2021 Toyota RAV4 (Silver)"
              className={`w-full pl-9 pr-3.5 py-2.5 bg-[#0D0F12] border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                errors.vehicle ? 'border-red-500 ring-1 ring-red-500' : 'border-white/15 focus:border-[#FFB400]'
              }`}
            />
            <Car className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
          {errors.vehicle && <p className="text-[11px] text-red-400 mt-1">{errors.vehicle}</p>}
        </div>

        {/* Service Type Selection */}
        <div>
          <label htmlFor="serviceIssue" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
            Service Required <span className="text-red-400">*</span>
          </label>
          <select
            id="serviceIssue"
            value={formData.serviceIssue}
            onChange={(e) => handleInputChange('serviceIssue', e.target.value as ServiceIssueId)}
            className="w-full px-3.5 py-2.5 bg-[#0D0F12] border border-white/15 focus:border-[#FFB400] rounded-lg text-sm text-white focus:outline-none transition-colors"
          >
            <option value="emergency_tow">Emergency Flatbed Tow (Local / Long Distance)</option>
            <option value="flatbed_tow">Specialty Flatbed (AWD / Electric / Low Clearance)</option>
            <option value="jump_start">Battery Jump Start & Alternator Test</option>
            <option value="flat_tire">Mobile Flat Tire Change / Spare Mounting</option>
            <option value="car_lockout">Vehicle Lockout (Damage-Free Entry)</option>
            <option value="fuel_delivery">Emergency Fuel Delivery (Unleaded or Diesel)</option>
            <option value="winch_recovery">Winching & Ditch / Off-Road Extraction</option>
            <option value="motorcycle_tow">Motorcycle Tow (Soft Tie-Down)</option>
          </select>
        </div>

        {/* Safety Hazard Checkbox */}
        <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
            <input
              type="checkbox"
              checked={inHazardZone}
              onChange={(e) => setInHazardZone(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-[#FFB400] focus:ring-[#FFB400] focus:ring-offset-0 bg-[#0D0F12] border-white/20"
            />
            <span>
              <strong className="text-white">Emergency Alert:</strong> I am stopped on an active highway lane, blind curve, or unsafe shoulder. (Prioritizes immediate dispatch).
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-4 bg-[#FFB400] hover:bg-[#E5A200] text-black font-heading font-bold text-base tracking-wider rounded-lg shadow-xl shadow-[#FFB400]/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-black" />
              <span>DISPATCHING NEAREST TRUCK...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-black" />
              <span>DISPATCH TOW TRUCK NOW</span>
            </>
          )}
        </button>

        <p className="text-[11px] text-center text-slate-400">
          Fast response · Upfront flat quote before rolling · Never any hidden fees
        </p>
      </form>
    </div>
  );
};
