/**
 * Conversion and Analytics Tracking System
 * Configured for GA4, Google Ads Call Conversions, and Dynamic Number Insertion (DNI)
 */

export const DEFAULT_PHONE_DISPLAY = '(512) 883-9247';
export const DEFAULT_PHONE_RAW = '5128839247';

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Resolves the phone number dynamically if Dynamic Number Insertion (DNI)
 * is passed via URL query parameters (e.g. ?phone=(512)%20555-0199 or ?gclid=...)
 */
export function getActivePhoneNumber(): { display: string; raw: string } {
  if (typeof window === 'undefined') {
    return { display: DEFAULT_PHONE_DISPLAY, raw: DEFAULT_PHONE_RAW };
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const dniPhone = params.get('phone');
    if (dniPhone && dniPhone.replace(/\D/g, '').length === 10) {
      const cleanDigits = dniPhone.replace(/\D/g, '');
      const formatted = `(${cleanDigits.slice(0, 3)}) ${cleanDigits.slice(3, 6)}-${cleanDigits.slice(6, 10)}`;
      return { display: formatted, raw: cleanDigits };
    }
  } catch {
    // fallback if error parsing
  }

  return { display: DEFAULT_PHONE_DISPLAY, raw: DEFAULT_PHONE_RAW };
}

/**
 * Dispatches click-to-call conversion event to Google Ads and GA4
 */
export function trackCallClick(source: string, phoneNumber?: string): void {
  const targetNumber = phoneNumber || DEFAULT_PHONE_DISPLAY;
  
  if (typeof window !== 'undefined') {
    // 1. Google Analytics 4 Event
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'click_to_call', {
        event_category: 'Lead',
        event_label: source,
        phone_number: targetNumber,
        value: 1.0,
      });
      // Google Ads Conversion Event placeholder (e.g. AW-XXXXXXXXX/YYYYYYYYYY)
      window.gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION-CALL-ID/click_to_call',
        value: 50.0,
        currency: 'USD',
      });
    }

    // 2. DataLayer push for Google Tag Manager / Meta Pixel
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'towing_call_initiated',
      call_source: source,
      phone_number: targetNumber,
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Dispatches dispatch form submit conversion event
 */
export function trackFormSubmission(serviceType: string, ticketId: string): void {
  if (typeof window !== 'undefined') {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'Emergency Dispatch Form',
        event_label: serviceType,
        ticket_id: ticketId,
        value: 65.0,
        currency: 'USD',
      });
      window.gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION-FORM-ID/dispatch_submission',
        value: 65.0,
        currency: 'USD',
      });
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'towing_request_submitted',
      service_type: serviceType,
      ticket_id: ticketId,
      timestamp: new Date().toISOString(),
    });
  }
}
